import { describe, expect, it } from "vitest";
import { buildContactMessage, formatPhone, MESSAGE_SUGGESTIONS, validateContact, validateMessage, validatePhone } from "@/features/site/utils/contact-validation";

describe("contact-validation", () => {
  it("acepta telefonos chilenos de 9 digitos con o sin +56", () => {
    expect(validatePhone("+56 9 1234 5678")).toBeUndefined();
    expect(validatePhone("912345678")).toBeUndefined();
    expect(validatePhone("(2) 2345 6789")).toBeUndefined();
  });

  it("rechaza telefonos incompletos, con letras o que empiezan en 0", () => {
    expect(validatePhone("")).toMatch(/9 dígitos/);
    expect(validatePhone("9 1234")).toMatch(/9 dígitos/);
    expect(validatePhone("012345678")).toMatch(/9 dígitos/);
    expect(validatePhone("9abc45678")).toMatch(/solo números/);
  });

  it("formatea el telefono y lo incluye en el mensaje de WhatsApp", () => {
    expect(formatPhone("56912345678")).toBe("+56 9 1234 5678");
    const text = buildContactMessage({ name: " Carla ", phone: "912345678", topic: "Quiero vender", message: "Tengo una casa." }, "Pamela");
    expect(text).toBe("Hola Pamela, soy Carla (+56 9 1234 5678). Quiero vender. Tengo una casa.");
  });

  it("las sugerencias cumplen las reglas del mensaje", () => {
    for (const list of Object.values(MESSAGE_SUGGESTIONS)) for (const text of list) expect(validateMessage(text)).toBeUndefined();
  });

  it("reune los errores de todos los campos", () => {
    expect(Object.keys(validateContact({ name: "", phone: "", topic: "Tengo una consulta", message: "" }))).toEqual(["name", "phone", "message"]);
  });
});
