const form = document.getElementById("formulaire-inscription");
const success = document.getElementById("message-succes");
const sendError = document.getElementById("message-envoi");

function setError(id, message) {
  const node = document.getElementById(id);
  if (!node) return;
  node.hidden = !message;
  node.textContent = message;
}

function required(value, label) {
  return value.trim() ? "" : `${label} est obligatoire.`;
}

if (form) {
  const preset = form.getAttribute("data-formation");
  const formationField = document.getElementById("formation");
  if (preset && formationField && !formationField.value) {
    formationField.value = preset;
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    success.hidden = true;
    sendError.hidden = true;

    const data = new FormData(form);
    const nom = String(data.get("nom") || "");
    const telephone = String(data.get("telephone") || "");
    const email = String(data.get("email") || "");
    const formation = String(data.get("formation") || "");
    const demande = String(data.get("demande") || "");
    const message = String(data.get("message") || "");

    const errors = {
      nom: required(nom, "Le nom"),
      telephone: required(telephone, "Le téléphone"),
      email: required(email, "L’e-mail"),
      formation: required(formation, "La formation"),
      demande: required(demande, "Le type de demande"),
      message: required(message, "Le message"),
    };

    if (!errors.email && !email.includes("@")) {
      errors.email = "Indiquez une adresse e-mail valide.";
    }

    setError("erreur-nom", errors.nom);
    setError("erreur-telephone", errors.telephone);
    setError("erreur-email", errors.email);
    setError("erreur-formation", errors.formation);
    setError("erreur-demande", errors.demande);
    setError("erreur-message", errors.message);

    if (Object.values(errors).some(Boolean)) return;

    try {
      const response = await fetch("https://formsubmit.co/ajax/williams@evle-dev.fr", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          _subject: "EVLE-Création — Démo formateur — Inscription ou devis",
          _template: "table",
          _captcha: "false",
          Demo: "Formations Loire Nevers",
          Nom: nom,
          Telephone: telephone,
          Email: email,
          Formation: formation,
          Demande: demande,
          Message: message,
          _replyto: email,
        }),
      });
      const result = await response.json();
      const ok = result.success === true || result.success === "true";
      if (!response.ok || !ok) {
        throw new Error(result.message || "Le message n’a pas pu partir.");
      }
      form.reset();
      if (preset && formationField) formationField.value = preset;
      success.hidden = false;
    } catch (error) {
      sendError.hidden = false;
      sendError.textContent =
        error instanceof Error
          ? `${error.message} Vous pouvez aussi appeler le 07 46 19 64 09.`
          : "Le message n’a pas pu partir. Appelez le 07 46 19 64 09.";
    }
  });
}
