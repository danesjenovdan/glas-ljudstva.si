document.addEventListener("DOMContentLoaded", () => {
  const forms = document.querySelectorAll(".subscribe-form");

  forms.forEach((form) => {
    const emailField = form.querySelector("#subscribe-email");

    form.addEventListener("submit", async (event) => {
      event.preventDefault();

      const email = emailField.value;

      let campaign_slug = "glas-ljudstva";
      let segment_id = 10;

      let url = `https://moj.djnd.si/${campaign_slug}/prijava?segment_id=${segment_id}`;
      url += `&email=${encodeURIComponent(email)}`;
      window.open(`${url}`, `_blank`);
    });
  });
});
