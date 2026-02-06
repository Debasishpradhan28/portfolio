const form = document.getElementById("contactForm");
const status = document.getElementById("formStatus");

// form.addEventListener("submit", async (e) => {
//   e.preventDefault();

//   const formData = {
//     name: form.name.value,
//     email: form.email.value,
//     message: form.message.value
//   };

//   try {
//     const res = await fetch("http://localhost:5000/api/contact", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(formData)
//     });

//     const data = await res.json();

//     if (data.success) {
//       status.textContent = "✏️ Letter sent successfully!";
//       form.reset();
//     } else {
//       status.textContent = data.message;
//     }
//   } catch (err) {
//     status.textContent = "Something went wrong.";
//   }
// });
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  form.classList.add("writing");

  setTimeout(async () => {
    const res = await fetch("http://localhost:5000/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.name.value,
        email: form.email.value,
        message: form.message.value
      })
    });

    const data = await res.json();

    if (data.success) {
        document.querySelector(".paper-inner").style.transform =
        "rotateX(-110deg)";
      form.classList.remove("writing");
      form.classList.add("sent");
    }
  }, 800);
});
