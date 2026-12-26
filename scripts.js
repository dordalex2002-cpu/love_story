(() => {
  // Необязательно: укажи ссылку для связи, например "https://t.me/username".
  // Если оставить пустой строкой, появится предложение написать в том же чате.
  const CONTACT_URL = "";

  const actions = document.querySelector("#actions");
  const yesButton = document.querySelector("#yes-button");
  const noButton = document.querySelector("#no-button");
  const yesAnswer = document.querySelector("#yes-answer");
  const noAnswer = document.querySelector("#no-answer");
  const contactLink = document.querySelector("#contact-link");

  if (
    !actions ||
    !yesButton ||
    !noButton ||
    !yesAnswer ||
    !noAnswer ||
    !contactLink
  ) {
    return;
  }

  if (CONTACT_URL.trim() !== "") {
    contactLink.href = CONTACT_URL.trim();
    contactLink.hidden = false;
  }

  function showAnswer(answer) {
    actions.hidden = true;

    const isYes = answer === "yes";
    const activeAnswer = isYes ? yesAnswer : noAnswer;
    const inactiveAnswer = isYes ? noAnswer : yesAnswer;

    inactiveAnswer.hidden = true;
    activeAnswer.hidden = false;

    const heading = activeAnswer.querySelector("h2");
    if (heading) {
      heading.focus();
    }
  }

  yesButton.addEventListener("click", () => showAnswer("yes"));
  noButton.addEventListener("click", () => showAnswer("no"));
})();