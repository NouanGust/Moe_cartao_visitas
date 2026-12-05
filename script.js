const PROFILE_CONFIG = {
  name: "MOÊ",
  role: "Artes em Mural",
  initials: "M",
  videoSrc: "0f2379d4-a8a7-4bdd-90ae-6fd00202ade1.MP4",
  videoPoster: "", 
  instagramUsername: "moe.artemural", 
  whatsappNumber: "5561982398721", 
  whatsappMessage: "Olá! Acabei de assistir ao vídeo da MOÊ pelo QR Code e gostaria de conversar sobre um mural."
};

document.addEventListener("DOMContentLoaded", () => {
  const nameEl = document.getElementById("profile-name");
  const roleEl = document.getElementById("profile-role");
  const initialsEl = document.getElementById("avatar-initials");

  const video = document.getElementById("intro-video");
  const videoSource = document.getElementById("video-source");
  const videoFallback = document.getElementById("video-fallback");
  const previewUnlockBtn = document.getElementById("preview-unlock-btn");

  const progressFill = document.getElementById("progress-fill");
  const videoHint = document.getElementById("video-hint");
  const contactSection = document.getElementById("contact-section");

  const whatsappLink = document.getElementById("whatsapp-link");
  const instagramLink = document.getElementById("instagram-link");

  // Preenche dados do perfil
  nameEl.textContent = PROFILE_CONFIG.name;
  roleEl.textContent = PROFILE_CONFIG.role;
  initialsEl.textContent = PROFILE_CONFIG.initials;
  document.title = `${PROFILE_CONFIG.name} — Cartão de Visitas`;

  // Configura vídeo
  videoSource.src = PROFILE_CONFIG.videoSrc;
  if (PROFILE_CONFIG.videoPoster) {
    video.poster = PROFILE_CONFIG.videoPoster;
  }
  video.load();

  // Configura links de contato
  const cleanPhone = PROFILE_CONFIG.whatsappNumber.replace(/\D/g, "");
  const encodedMsg = encodeURIComponent(PROFILE_CONFIG.whatsappMessage);
  whatsappLink.href = `https://wa.me/${cleanPhone}?text=${encodedMsg}`;

  const cleanInsta = PROFILE_CONFIG.instagramUsername.replace(/^@/, "");
  instagramLink.href = `https://instagram.com/${cleanInsta}`;

  let isUnlocked = false;

  function unlockContacts() {
    if (isUnlocked) return;
    isUnlocked = true;

    progressFill.style.width = "100%";
    videoHint.textContent = "Vídeo concluído! Canais de contato liberados abaixo.";
    videoHint.classList.add("is-complete");

    contactSection.classList.remove("is-locked");
    contactSection.setAttribute("aria-hidden", "false");

    // Rola suavemente até os botões em telas menores
    setTimeout(() => {
      contactSection.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }, 200);
  }

  // Atualiza barra de progresso durante a reprodução
  video.addEventListener("timeupdate", () => {
    if (!video.duration || Number.isNaN(video.duration)) return;
    const percent = Math.min(100, (video.currentTime / video.duration) * 100);
    progressFill.style.width = `${percent.toFixed(1)}%`;
  });

  // Libera contatos quando o vídeo termina completamente
  video.addEventListener("ended", unlockContacts);

  // Exibe fallback amigável se o arquivo de vídeo ainda não existir
  function showVideoFallback() {
    videoFallback.classList.remove("hidden");
  }

  videoSource.addEventListener("error", showVideoFallback);
  video.addEventListener("error", showVideoFallback);

  // Botão de teste no modo preview (quando ainda não há vídeo)
  previewUnlockBtn.addEventListener("click", unlockContacts);
});
