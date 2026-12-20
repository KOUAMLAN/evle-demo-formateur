function login() {
  let button = document.querySelector("#login-submit");
  let error = document.querySelector("#login-error");

  button.addEventListener("click", (e) => {
    e.preventDefault();
    error.innerHTML = "La connexion formateur est ouverte à la livraison, avec le mot de passe remis au client.";
    error.removeAttribute("hidden");
  });
}
login();
