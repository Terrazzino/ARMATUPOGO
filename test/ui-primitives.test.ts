import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import {
  formatCurrencyArs,
  formatDayMonthBadge,
  formatLongDateEsAr,
  formatShortDateEsAr,
  formatTime24h,
  formatTimeRange24h,
} from "@/lib/formatters";
import { Button } from "@/components/shared/Button";
import {
  FormFeedback,
  FormField,
  getFieldDescribedBy,
  Input,
} from "@/components/shared/FormField";
import { Modal, resolveModalCloseDecision } from "@/components/shared/Modal";
import { resolveStatusPresentation, StatusBadge } from "@/components/shared/StatusBadge";
import { resolveNextTabIndex, TabList } from "@/components/shared/Tabs";

describe("lib/formatters — formatos argentinos 24h y moneda", () => {
  const sampleStart = new Date(2026, 11, 6, 17, 0, 0); // 6 dic 2026 17:00 hora local
  const sampleEnd = new Date(2026, 11, 6, 21, 30, 0); // 6 dic 2026 21:30 hora local

  it("formatea horarios en 24 horas sin sufijo a. m. / p. m.", () => {
    const time = formatTime24h(sampleStart);
    expect(time).toBe("17:00");
    expect(time.toLowerCase()).not.toContain("p. m");
    expect(time.toLowerCase()).not.toContain("a. m");
  });

  it("formatea rango horario en 24h con sufijo hs", () => {
    expect(formatTimeRange24h(sampleStart, sampleEnd)).toBe("17:00 a 21:30 hs");
  });

  it("capitaliza solo la primera letra de la fecha larga y conserva preposiciones en minúscula", () => {
    const withoutYear = formatLongDateEsAr(sampleStart);
    const withYear = formatLongDateEsAr(sampleStart, { includeYear: true });

    expect(withoutYear[0]).toBe(withoutYear[0].toUpperCase());
    expect(withoutYear).toContain(" de ");
    expect(withoutYear).not.toContain(" De ");
    expect(withYear).toContain(" de 2026");
    expect(withYear).not.toContain(" De ");
  });

  it("formatea fecha corta DD/MM/AAAA y badge día/mes", () => {
    expect(formatShortDateEsAr(sampleStart)).toBe("06/12/2026");
    const badge = formatDayMonthBadge(sampleStart);
    expect(badge.day).toBe("06");
    expect(badge.month).not.toContain(".");
  });

  it("formatea montos en pesos argentinos y maneja valores vacíos o inválidos", () => {
    expect(formatCurrencyArs(50000)).toBe("$50.000");
    expect(formatCurrencyArs("10000")).toBe("$10.000");
    expect(formatCurrencyArs(null)).toBeNull();
    expect(formatCurrencyArs("")).toBeNull();
    expect(formatCurrencyArs("no-es-numero")).toBeNull();
  });

  it("retorna cadena vacía ante fechas inválidas sin lanzar excepción", () => {
    expect(formatTime24h("invalid-date")).toBe("");
    expect(formatLongDateEsAr("invalid-date")).toBe("");
    expect(formatShortDateEsAr("invalid-date")).toBe("");
  });
});

describe("StatusBadge — renderizado y categorías semánticas de DESIGN.md", () => {
  it("clasifica los estados del dominio en las 5 categorías semánticas con texto explícito", () => {
    expect(resolveStatusPresentation("PUBLICADO").tone).toBe("success");
    expect(resolveStatusPresentation("ACORDADO").tone).toBe("success");
    expect(resolveStatusPresentation("COMPLETADO").tone).toBe("success");
    expect(resolveStatusPresentation("ACEPTADA").tone).toBe("success");

    expect(resolveStatusPresentation("NEGOCIANDO").tone).toBe("info");
    expect(resolveStatusPresentation("PROPUESTA").tone).toBe("info");

    expect(resolveStatusPresentation("PENDIENTE").tone).toBe("warning");
    expect(resolveStatusPresentation("Pendiente de finalización").tone).toBe("warning");

    expect(resolveStatusPresentation("CANCELADO").tone).toBe("danger");
    expect(resolveStatusPresentation("RECHAZADA").tone).toBe("danger");
    expect(resolveStatusPresentation("Evento cancelado").tone).toBe("danger");

    expect(resolveStatusPresentation("CANCELADA").tone).toBe("neutral");
    expect(resolveStatusPresentation("CONTRAOFERTADA").tone).toBe("neutral");
    expect(resolveStatusPresentation("Activo").tone).toBe("success");
    expect(resolveStatusPresentation("Inactivo").tone).toBe("neutral");
  });

  it("renderiza texto explícito, icono decorativo aria-hidden y forma rectangular sin rounded-full", () => {
    const html = renderToStaticMarkup(createElement(StatusBadge, { status: "NEGOCIANDO" }));
    expect(html).toContain('data-status-tone="info"');
    expect(html).toContain("En negociación");
    expect(html).toContain('aria-hidden="true"');
    expect(html).toContain("rounded-sm");
    expect(html).not.toContain("rounded-full");
  });
});

describe("Button y FormField — estados accesibles y ARIA", () => {
  it("Button aplica disabled, aria-busy y loadingText cuando está cargando", () => {
    const html = renderToStaticMarkup(
      createElement(
        Button,
        { variant: "danger", loading: true, loadingText: "Cancelando..." },
        "Cancelar"
      )
    );
    expect(html).toContain("atp-button-danger");
    expect(html).toContain("disabled");
    expect(html).toContain('aria-busy="true"');
    expect(html).toContain("Cancelando...");
  });

  it("FormField vincula label, ayuda y mensaje de error con role=alert", () => {
    expect(getFieldDescribedBy("email", {})).toBeUndefined();
    expect(getFieldDescribedBy("email", { hasHelp: true, hasError: true })).toBe(
      "email-help email-error"
    );

    const html = renderToStaticMarkup(
      createElement(
        FormField,
        {
          id: "event-price",
          label: "Precio de entrada",
          required: true,
          helpText: "Ingresá 0 si es gratuita.",
          error: "El monto es obligatorio.",
        },
        createElement(Input, {
          id: "event-price",
          hasError: true,
          "aria-describedby": getFieldDescribedBy("event-price", {
            hasHelp: true,
            hasError: true,
          }),
        })
      )
    );

    expect(html).toContain('for="event-price"');
    expect(html).toContain('id="event-price-help"');
    expect(html).toContain('id="event-price-error"');
    expect(html).toContain('role="alert"');
    expect(html).toContain('aria-invalid="true"');
    expect(html).toContain("border-danger-text");
  });

  it("FormFeedback usa role=alert para error y role=status para éxito", () => {
    const errHtml = renderToStaticMarkup(
      createElement(FormFeedback, { variant: "error" }, "Fallo")
    );
    const okHtml = renderToStaticMarkup(
      createElement(FormFeedback, { variant: "success" }, "Listo")
    );
    expect(errHtml).toContain('role="alert"');
    expect(okHtml).toContain('role="status"');
  });
});

describe("Tabs — navegación por teclado WAI-ARIA y renderizado", () => {
  it("resuelve ArrowRight y ArrowLeft con ciclo continuo, además de Home y End", () => {
    expect(resolveNextTabIndex(0, "ArrowRight", 4)).toBe(1);
    expect(resolveNextTabIndex(3, "ArrowRight", 4)).toBe(0);
    expect(resolveNextTabIndex(0, "ArrowLeft", 4)).toBe(3);
    expect(resolveNextTabIndex(2, "ArrowLeft", 4)).toBe(1);
    expect(resolveNextTabIndex(2, "Home", 4)).toBe(0);
    expect(resolveNextTabIndex(1, "End", 4)).toBe(3);
    expect(resolveNextTabIndex(1, "Enter", 4)).toBeNull();
  });

  it("renderiza role=tablist, roving tabIndex y aria-selected correctamente", () => {
    const html = renderToStaticMarkup(
      createElement(TabList, {
        ariaLabel: "Filtrar eventos",
        idPrefix: "events",
        defaultPanelId: "events-panel",
        activeTab: "finished",
        onChange: () => {},
        tabs: [
          { id: "upcoming", label: "Próximos", count: 2 },
          { id: "finished", label: "Finalizados", count: 1 },
        ],
      })
    );

    expect(html).toContain('role="tablist"');
    expect(html).toContain('aria-selected="false"');
    expect(html).toContain('aria-selected="true"');
    expect(html).toContain('tabindex="-1"');
    expect(html).toContain('tabindex="0"');
    expect(html).toContain("overflow-x-auto");
  });
});

describe("Modal accesible — protección de cierre y semántica ARIA", () => {
  it("bloquea el cierre cuando hay una operación crítica en curso (busy)", () => {
    expect(
      resolveModalCloseDecision({ busy: true, dirty: false, confirmingDiscard: false })
    ).toBe("block");
    expect(
      resolveModalCloseDecision({ busy: true, dirty: true, confirmingDiscard: true })
    ).toBe("block");
  });

  it("exige confirmación antes de descartar cambios sin guardar (dirty)", () => {
    expect(
      resolveModalCloseDecision({ busy: false, dirty: true, confirmingDiscard: false })
    ).toBe("confirm-discard");
    expect(
      resolveModalCloseDecision({ busy: false, dirty: true, confirmingDiscard: true })
    ).toBe("close");
    expect(
      resolveModalCloseDecision({ busy: false, dirty: false, confirmingDiscard: false })
    ).toBe("close");
  });

  it("renderiza diálogo accesible con botón de cierre >=44px, título, subtítulo y footer", () => {
    const closedHtml = renderToStaticMarkup(
      createElement(Modal, { open: false, onClose: () => {}, title: "Oculto" }, "Cuerpo")
    );
    expect(closedHtml).toBe("");

    const openHtml = renderToStaticMarkup(
      createElement(
        Modal,
        {
          open: true,
          onClose: () => {},
          eyebrow: "Confirmación",
          title: "Cancelar acuerdo",
          subtitle: "Esta acción no se puede deshacer.",
          closeLabel: "Cerrar diálogo de cancelación",
          footer: createElement(Button, { variant: "danger" }, "Confirmar"),
        },
        createElement(FormFeedback, { variant: "error" }, "Indicá un motivo válido.")
      )
    );

    expect(openHtml).toContain('role="dialog"');
    expect(openHtml).toContain('aria-modal="true"');
    expect(openHtml).toContain("aria-labelledby=");
    expect(openHtml).toContain("aria-describedby=");
    expect(openHtml).toContain('aria-label="Cerrar diálogo de cancelación"');
    expect(openHtml).toContain("min-h-11 min-w-11");
    expect(openHtml).toContain("Indicá un motivo válido.");
    expect(openHtml).toContain("<footer");
  });
});
