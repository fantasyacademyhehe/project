document.addEventListener("DOMContentLoaded", () => {

  // ================= TITLE ANIMATION =================
  const title = document.querySelector(".school-name");
  if(title) {
    title.style.opacity = 0;
    title.style.transform = "translateY(30px)";
    setTimeout(() => {
      title.style.transition = "1.2s ease";
      title.style.opacity = 1;
      title.style.transform = "translateY(0)";
    }, 300);

    // Typing effect
    const letters = document.querySelectorAll(".school-name span");
    letters.forEach((span, i) => {
      if (!span.classList.contains("space")) {
        span.style.opacity = 0;
        setTimeout(() => {
          span.style.opacity = 1;
        }, i * 100);
      }
    });
  }

  // ================= SCROLL REVEAL =================
  const reveals = document.querySelectorAll(".reveal");
  const revealCards = document.querySelectorAll(".reveal-card");
  const footer = document.querySelector(".lux-footer");
  const invitationText = document.querySelector(".invitation-text");
  const studentSection = document.querySelector(".reveal-student");

  function revealOnScroll() {
    const windowHeight = window.innerHeight;

    reveals.forEach(section => {
      if(section.getBoundingClientRect().top < windowHeight - 120){
        section.classList.add("active");
      }
    });

    revealCards.forEach((card, index) => {
      if(card.getBoundingClientRect().top < windowHeight - 100){
        setTimeout(() => card.classList.add("active"), index * 200);
      }
    });

    if(footer && footer.getBoundingClientRect().top < windowHeight - 50){
      footer.classList.add("active");
    }

    if(invitationText && invitationText.getBoundingClientRect().top < windowHeight - 100){
      invitationText.classList.add("active");
    }

    if(studentSection && studentSection.getBoundingClientRect().top < windowHeight - 100){
      studentSection.classList.add("active");
    }
  }

  window.addEventListener("scroll", revealOnScroll);
  revealOnScroll();

  // ================= CARD GLOW =================
  const cards = document.querySelectorAll(".reveal-card, .portal-card");
  cards.forEach(card => {
    card.addEventListener("mouseenter", () => card.classList.add("glow"));
    card.addEventListener("mouseleave", () => card.classList.remove("glow"));
  });

  // ================= TOTAL STUDENTS COUNT UP =================
  const statNumber = document.querySelector(".stat-number");
  if(statNumber){
    let count = 0;
    const target = parseInt(statNumber.textContent) || 2;
    const speed = 80;
    const counter = setInterval(() => {
      if(count < target){
        count++;
        statNumber.textContent = count;
      } else clearInterval(counter);
    }, speed);
  }

  // ================= PORTAL CARDS =================
  const portalCards = document.querySelectorAll(".portal-card");
  portalCards.forEach((card, index) => {
    // Entrance animation
    setTimeout(() => card.classList.add("portal-visible"), index * 200 + 300);

    // White shimmer on load
    setTimeout(() => {
      card.classList.add("shimmer-active");
      setTimeout(() => card.classList.remove("shimmer-active"), 1800);
    }, index * 500 + 400);

    // Hover shimmer and glow
    card.addEventListener("mouseenter", () => {
      card.classList.add("shimmer-active");
      card.classList.add("portal-glow");
      setTimeout(() => card.classList.remove("shimmer-active"), 1800);
    });
    card.addEventListener("mouseleave", () => card.classList.remove("portal-glow"));

    // Click ripple effect
    card.addEventListener("click", (e) => {
      const ripple = document.createElement("span");
      ripple.className = "portal-ripple";
      const rect = card.getBoundingClientRect();
      ripple.style.left = `${e.clientX - rect.left}px`;
      ripple.style.top = `${e.clientY - rect.top}px`;
      card.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });

  // ================= REGISTRATION =================
  const regForm = document.getElementById("regForm");
  const regCompleteCard = document.getElementById("regCompleteCard");
  if(regForm){
    regForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const studentData = {
        fullName: document.getElementById("name").value.trim(),
        age: document.getElementById("age").value.trim(),
        email: document.getElementById("email").value.trim(),
        password: document.getElementById("password").value.trim(),
        element: determineElement()
      };
      localStorage.setItem("studentData", JSON.stringify(studentData));
      if(regCompleteCard){
        regCompleteCard.style.display = "block";
      }
      regForm.style.display = "none";
    });
  }

  const returnPortal = document.getElementById("returnPortal");
  if(returnPortal){
    returnPortal.addEventListener("click", () => {
      window.location.href = "portal.html";
    });
  }

  function determineElement(){
    const q1 = document.getElementById("q1")?.value || "";
    const q2 = document.getElementById("q2")?.value || "";
    if(q1 === q2 && q1 !== "") return q1;
    if(q1 !== "") return q1;
    return "Fire";
  }

  // ================= LOGIN =================
  const loginForm = document.getElementById("loginForm");
  if(loginForm){
    loginForm.addEventListener("submit", function(e){
      e.preventDefault();
      const enteredName = document.getElementById("loginName").value.trim();
      const enteredPassword = document.getElementById("loginPassword").value.trim();
      const errorMsg = document.getElementById("loginError");

      const storedStudent = JSON.parse(localStorage.getItem("studentData"));

      if(!storedStudent){
        if(errorMsg) errorMsg.style.display = "block";
        return;
      }

      if(enteredName === storedStudent.fullName && enteredPassword === storedStudent.password){
        localStorage.setItem("loggedIn", "true");
        window.location.href = "dashboard.html";
      } else {
        if(errorMsg){
          errorMsg.style.display = "block";
          errorMsg.textContent = "Full Name or Password is incorrect!";
        }
      }
    });
  }

});



document.addEventListener("DOMContentLoaded", () => {

  const student = JSON.parse(localStorage.getItem("studentData")) || {};

  // TEXT DATA
  document.getElementById("studentName").textContent = student.fullName || "—";

  document.getElementById("studentAge").textContent = student.age ? `Age: ${student.age}` : "—";
  document.getElementById("studentEmail").textContent = student.email || "—";
  document.getElementById("elementName").textContent = student.element || "—";

  /* PROFILE PIC */
  const profileCircle = document.getElementById("profileCircle");
  const profileUpload = document.getElementById("profileUpload");

  profileCircle.addEventListener("click", () => profileUpload.click());

  profileUpload.addEventListener("change", e => {
    const file = e.target.files[0];
    const reader = new FileReader();

    reader.onload = () => {
      localStorage.setItem("profilePic", reader.result);
      profileCircle.innerHTML = `<img src="${reader.result}">`;
    };

    if (file) reader.readAsDataURL(file);
  });

  const savedProfile = localStorage.getItem("profilePic");
  if (savedProfile) {
    profileCircle.innerHTML = `<img src="${savedProfile}">`;
  }

  /* ELEMENT IMAGE */
  const elementImage = document.getElementById("elementImage");
  const elementUpload = document.getElementById("elementUpload");

  elementImage.addEventListener("click", () => elementUpload.click());

  elementUpload.addEventListener("change", e => {
    const reader = new FileReader();
    reader.onload = () => {
      localStorage.setItem("elementImage", reader.result);
      elementImage.innerHTML = `<img src="${reader.result}">`;
    };
    reader.readAsDataURL(e.target.files[0]);
  });

  const savedElement = localStorage.getItem("elementImage");
  if (savedElement) {
    elementImage.innerHTML = `<img src="${savedElement}">`;
  }

  /* EXTRA IMAGES */
  document.querySelectorAll(".image-box").forEach(box => {
    const index = box.dataset.index;
    const saved = localStorage.getItem(`extraImg${index}`);
    if (saved) box.style.backgroundImage = `url(${saved})`;

    box.addEventListener("click", () => {
      const input = document.createElement("input");
      input.type = "file";
      input.accept = "image/*";

      input.onchange = e => {
        const reader = new FileReader();
        reader.onload = () => {
          localStorage.setItem(`extraImg${index}`, reader.result);
          box.style.backgroundImage = `url(${reader.result})`;
        };
        reader.readAsDataURL(e.target.files[0]);
      };

      input.click();
    });
  });

});
