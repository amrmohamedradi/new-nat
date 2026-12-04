import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { InquiryForm } from "./InquiryForm";

describe("Arabic inquiry form", () => {
  it("shows translated fields and validation while retaining service IDs", () => {
    render(<InquiryForm locale="ar" />);
    expect(screen.getByLabelText(/الاسم الكامل/)).toBeInTheDocument();
    const service = screen.getByRole("checkbox", { name: /استراتيجية التسويق والاستشارات/ });
    expect(service).toHaveAttribute("value", "consultations-strategy");
    fireEvent.click(screen.getByRole("button", { name: /إرسال الاستفسار/ }));
    expect(screen.getByText("يرجى إدخال الاسم الكامل.")).toBeInTheDocument();
    expect(screen.getByText("يرجى إدخال البريد الإلكتروني.")).toBeInTheDocument();
    expect(screen.getByText("يرجى اختيار خدمة واحدة على الأقل.")).toBeInTheDocument();
  });
});
