const links = [
    { 
        href: "https://www.linkedin.com/in/-nathanau/", 
        src: "https://img.icons8.com/?size=100&id=446&format=png&color=ffffff", 
        alt: "LinkedIn" 
    },
    { 
        href: "https://www.github.com/nathan-au", 
        src: "https://img.icons8.com/?size=100&id=467&format=png&color=ffffff", 
        alt: "GitHub" 
    },
]

const linksContainer = document.getElementById("links-container")

let linksHTML = ""
links.forEach(link => {
    linksHTML += `
        <a href="${link.href}" target="_blank">
            <img class="w-15 h-15 hover:scale-115 transition-transform duration-200" src="${link.src}" alt="${link.alt}">
        </a>
    `
})

linksContainer.innerHTML = linksHTML