import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vite-plus/test";
import { parseSiteConfig } from "@shared/config-schema";
import { faqs } from "@/content/faq";
import { services } from "@/content/services";
import { THEME_STORAGE_KEY } from "@/lib/theme";
import { App } from "./App";

const config = parseSiteConfig({
  SITE_URL: "https://example.test",
  BOOKING_URL: "https://booking.example.test/abc",
  WHATSAPP_NUMBER: "50760001234",
  INSTAGRAM_HANDLE: "some.handle",
  CONTACT_EMAIL: "hola@example.test",
});

beforeEach(() => {
  localStorage.clear();
  document.documentElement.classList.remove("dark");
  // jsdom has no matchMedia.
  window.matchMedia ??= ((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addEventListener: () => {},
    removeEventListener: () => {},
    addListener: () => {},
    removeListener: () => {},
    dispatchEvent: () => false,
  })) as typeof window.matchMedia;
});

describe("<App />", () => {
  it("points every booking CTA at BOOKING_URL", () => {
    render(<App config={config} />);
    const ctas = screen.getAllByTestId("booking-cta");
    // Header, hero and contact banner (the mobile menu renders on demand).
    expect(ctas.length).toBeGreaterThanOrEqual(3);
    for (const cta of ctas) {
      expect(cta).toHaveAttribute("href", "https://booking.example.test/abc");
      expect(cta).toHaveAttribute("target", "_blank");
      expect(cta).toHaveTextContent("Agenda tu cita");
    }
  });

  it("renders the sections in order", () => {
    const { container } = render(<App config={config} />);
    const ids = [...container.querySelectorAll("main > section")].map((section) => section.id);
    expect(ids).toEqual(["inicio", "sobre-mi", "servicios", "preguntas", "contacto"]);
  });

  it("shows the professional identity", () => {
    render(<App config={config} />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Tu psicóloga de confianza",
    );
    expect(screen.getByText("Lcda. Katherina Ríos")).toBeInTheDocument();
    expect(screen.getAllByText(/Idoneidad 8468/).length).toBeGreaterThan(0);
  });

  it("lists every service and FAQ from the content files", () => {
    render(<App config={config} />);
    const servicesSection = screen.getByRole("region", { name: "Servicios" });
    for (const service of services) {
      expect(within(servicesSection).getByText(service.title)).toBeInTheDocument();
    }
    for (const item of faqs) {
      expect(screen.getByRole("button", { name: item.question })).toBeInTheDocument();
    }
  });

  it("links contact channels from the config", () => {
    render(<App config={config} />);
    const contact = screen.getByRole("region", { name: "Contacto" });
    expect(within(contact).getByText("+507 6000-1234").closest("a")).toHaveAttribute(
      "href",
      expect.stringContaining("https://wa.me/50760001234"),
    );
    expect(within(contact).getByText("@some.handle").closest("a")).toHaveAttribute(
      "href",
      "https://www.instagram.com/some.handle/",
    );
    expect(within(contact).getByText("hola@example.test").closest("a")).toHaveAttribute(
      "href",
      "mailto:hola@example.test",
    );
    expect(screen.getByTestId("whatsapp-floating")).toHaveAttribute(
      "href",
      expect.stringContaining("https://wa.me/50760001234"),
    );
  });

  it("expands a FAQ answer with config-driven links", async () => {
    const user = userEvent.setup();
    render(<App config={config} />);
    await user.click(screen.getByRole("button", { name: "¿Cómo puedo agendar una sesión?" }));
    expect(screen.getByRole("link", { name: "agenda en línea" })).toHaveAttribute(
      "href",
      "https://booking.example.test/abc",
    );
  });

  it("switches to dark mode and remembers the choice", async () => {
    const user = userEvent.setup();
    render(<App config={config} />);
    await user.click(screen.getByRole("button", { name: "Cambiar tema" }));
    await user.click(await screen.findByRole("menuitemradio", { name: "Oscuro" }));
    expect(document.documentElement).toHaveClass("dark");
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe("dark");
  });
});
