const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { createRequire } = require("node:module");
const ts = require("typescript");

// Exercise this landing page's submit handler through the real mail controller
// and mail service. Only SMTP and CRM delivery are stubbed; no real mail is sent.
function setup({ rejectRecipient = false, thirdRecipient = "social@example.test" } = {}) {
  const env = {
    NEXT_PUBLIC_API_BASE_URL: "https://api.example.test",
    ENQUIRY_EMAIL_1: "sales@example.test",
    ENQUIRY_EMAIL_2: "marketing@example.test",
    ...(thirdRecipient ? { ENQUIRY_EMAIL_3: thirdRecipient } : {}),
    MAIL_FROM_NAME: "BrainADZ Live",
    MAIL_FROM_EMAIL: "website@example.test",
  };
  const sent = [];
  const requests = [];
  const redirects = [];
  const errors = [];
  function load(relative, stubs = {}, globals = {}) {
    const filename = path.resolve(__dirname, relative);
    const realRequire = createRequire(filename);
    let source = fs.readFileSync(filename, "utf8");
    if (filename.endsWith(".ts") || filename.endsWith(".tsx")) {
      source = ts.transpileModule(source, {
        compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX },
      }).outputText;
    }
    const module = { exports: {} };
    vm.runInNewContext(source, {
      module, exports: module.exports, process: { env },
      require: (name) => stubs[name] || realRequire(name),
      console: { error() {} }, ...globals,
    }, { filename });
    return module.exports;
  }
  const mailer = load("../../server/service/mailerService.js", {
    nodemailer: { createTransport: () => ({ sendMail: async (message) => {
      sent.push(message);
      return { accepted: [env.ENQUIRY_EMAIL_1, env.ENQUIRY_EMAIL_2],
        rejected: rejectRecipient ? [thirdRecipient] : [] };
    } }) },
  });
  const controller = load("../../server/controllers/mailerController.js", {
    "../service/mailerService": mailer,
    "../service/liveEnquiryService": {
      enqueueLiveEnquiry: async () => {},
      deliverQueuedLiveEnquiry: async () => ({ saved: true }),
    },
  });
  const api = load("../lib/api.ts");
  const jsx = (type, props) => ({ type, props });
  const form = load("../components/SmartBoardEnquiryForm.tsx", {
    "@/lib/api": api,
    react: {
      useState: (initial) => [initial, (value) => {
        if (typeof value === "string" && value) errors.push(value);
      }],
      useRef: () => ({ current: null }),
    },
    "react/jsx-runtime": { jsx, jsxs: jsx },
  }, {
    FormData: class { constructor(fields) { this.fields = fields; } get(key) { return this.fields[key]; } },
    window: { location: {
      href: "https://brainadzlive.com/smart-board-for-teaching",
      assign: (url) => redirects.push(url),
    } },
    fetch: async (url, options) => {
      requests.push({ url, ...options });
      const response = {
        set() { return this; },
        status(code) { this.code = code; return this; },
        json(body) { this.body = body; return this; },
      };
      await controller.sendEnquireNow({ body: JSON.parse(options.body) }, response);
      return { ok: response.code === 200, json: async () => response.body };
    },
  });
  const tree = form.default({ heading: "Smart Board", buttonText: "Submit Enquiry", id: "hero-enquiry" });
  const submit = tree.props.children.find((child) => child?.type === "form").props.onSubmit;
  return { sent, requests, redirects, errors, submit: (fields) => submit({
    preventDefault() {}, currentTarget: fields,
  }) };
}

const fields = {
  name: "Teacher <One>", company: "Example School", location: "New Delhi", phone: "9876543210",
  email: "teacher@example.test", requirement: "School", message: "Need two boards",
};

test("smart board enquiry emails all three configured recipients with the page's details", async () => {
  const flow = setup();
  await flow.submit(fields);
  assert.equal(flow.requests[0].url, "https://api.example.test/api/enquire-now");
  assert.equal(flow.requests[0].method, "POST");
  assert.equal(flow.sent.length, 1);
  assert.equal(flow.sent[0].to, "sales@example.test, marketing@example.test, social@example.test");
  assert.equal(flow.sent[0].replyTo, fields.email);
  for (const detail of ["Teacher &lt;One&gt;", fields.company, fields.location, fields.email,
    fields.phone, "Smart Board for Teaching", "Requirement: School", fields.message,
    "https://brainadzlive.com/smart-board-for-teaching"]) {
    assert.ok(flow.sent[0].html.includes(detail), detail);
  }
  assert.deepEqual(flow.redirects, ["/smart-board-for-teaching/thank-you"]);
  assert.deepEqual(flow.errors, []);
});

test("smart board enquiry retains the existing third-recipient fallback", async () => {
  const flow = setup({ thirdRecipient: "" });
  await flow.submit(fields);
  assert.equal(flow.sent[0].to, "sales@example.test, marketing@example.test, social@brainadz.com");
  assert.equal(flow.redirects.length, 1);
});

test("smart board form stays on the page when SMTP rejects a recipient", async () => {
  const flow = setup({ rejectRecipient: true });
  await flow.submit(fields);
  assert.deepEqual(flow.redirects, []);
  assert.deepEqual(flow.errors, ["Failed to send enquiry."]);
});
