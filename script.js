function toggleMode() {
  const html = document.documentElement
  html.classList.toggle("light")

  //pegar a tag img
  const img = document.querySelector("#profile img")

  //subistituir a imagem
  if (html.classList.contains("light")) {
    //com light mode add imagem light(foto perfil no modo claro)
    img.setAttribute("src", "./assets/texte perfil.png")
  } else {
    //sem light, imagem normal(foto perfil modo escuro)
    img.setAttribute("src", "./assets/image-removebg-preview.png")
  }
}
