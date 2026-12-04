import { describe, expect, it } from "vitest";
import { buildInquiryEmail } from "./inquiry-email";

const inquiry = {
  start: "call",
  phone: "",
  company: "",
  website: "",
  budget: "",
  fullName: "Test Client",
  businessType: "Online store",
  instagram: "test.client",
  email: "test@example.com",
  services: ["branding-packaging"],
  message: "Hello\nsecond line",
};
const submittedAt = new Date("2026-11-04T12:30:00Z");

describe("buildInquiryEmail", () => {
  it("includes the new lead details, escaped, with call and WhatsApp links", () => {
    const { html, text } = buildInquiryEmail(
      { ...inquiry, phone: "+20 100 123 4567", company: "Olive <Oak>", website: "https://example.com", budget: "500-1500" },
      submittedAt,
    );
    expect(text).toContain("Wants to start with: Book a free discovery call");
    expect(text).toContain("Phone / WhatsApp: +20 100 123 4567");
    expect(text).toContain("Company: Olive <Oak>");
    expect(text).toContain("Website: https://example.com");
    expect(text).toContain("Monthly budget: $500 – $1,500");
    expect(html).toContain("Olive &lt;Oak&gt;");
    expect(html).toContain('href="tel:+201001234567"');
    expect(html).toContain('href="https://wa.me/201001234567"');
  });

  it("includes and escapes the business type in the notification", () => {
    const { html, text } = buildInquiryEmail({ ...inquiry, businessType: '<b>Food & drink</b>' }, submittedAt);
    expect(text).toContain("Industry: <b>Food & drink</b>");
    expect(html).toContain("&lt;b&gt;Food &amp; drink&lt;/b&gt;");
    expect(html).not.toContain("<b>Food");
  });

  it("handles a business type that was left blank", () => {
    const { text } = buildInquiryEmail({ ...inquiry, businessType: "" }, submittedAt);
    expect(text).toContain("Industry: Not provided");
  });

  it("handles an inquiry without an Instagram account", () => {
    const { html, text } = buildInquiryEmail({ ...inquiry, instagram: "" }, submittedAt);
    expect(text).toContain("Instagram: Not provided");
    expect(html).toContain("Not provided");
    expect(html).not.toContain('href="https://instagram.com/"');
  });

  it("includes every required field in the plain text version", () => {
    const { text } = buildInquiryEmail(inquiry, submittedAt);

    expect(text).toContain("Full name: Test Client");
    expect(text).toContain("Instagram: @test.client");
    expect(text).toContain("Email: test@example.com");
    expect(text).toContain("Service: Branding, Visual Identity & Packaging");
    expect(text).toContain("Hello\nsecond line");
  });

  it("lists every chosen service", () => {
    const { text, html } = buildInquiryEmail(
      { ...inquiry, services: ["consultations-strategy", "not-sure"] },
      submittedAt,
    );

    expect(text).toContain("Services: Marketing Strategy & Consultations, Not sure yet, help me choose");
    expect(html).toContain("Marketing Strategy &amp; Consultations<br>Not sure yet, help me choose");
  });

  it("shows the submission time in Cairo time and in UTC", () => {
    const { text } = buildInquiryEmail(inquiry, submittedAt);

    expect(text).toContain("14:30 (Cairo)");
    expect(text).toContain("2026-11-04T12:30:00.000Z UTC");
  });

  it("links the Instagram handle and the email address in the HTML version", () => {
    const { html } = buildInquiryEmail(inquiry, submittedAt);

    expect(html).toMatch(/href="https:\/\/(www\.)?instagram\.com\/test\.client"/);
    expect(html).toContain('href="mailto:test@example.com"');
  });

  it("escapes HTML in every user supplied value", () => {
    const { html } = buildInquiryEmail(
      { ...inquiry, fullName: 'Eve <img src=x onerror="alert(1)">', message: "<script>steal()</script>" },
      submittedAt,
    );

    expect(html).not.toContain("<script>");
    expect(html).not.toContain("<img src=x");
    expect(html).toContain("&lt;script&gt;");
  });

  it("shows a placeholder when no project details were given", () => {
    const { text } = buildInquiryEmail({ ...inquiry, message: "" }, submittedAt);

    expect(text).toContain("—");
  });
});
