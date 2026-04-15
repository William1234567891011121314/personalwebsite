async function loadComponent(div, file) {
    try {
        const response = await fetch(file)
        const html = await response.text()
        div.innerHTML += html
    } catch (error) {
        console.log("unable to laod component: ", error)
    }
}

async function loadLanguage(opt, langFile) { //opt = 0 -> english. opt = 1 -> portuguese
    try {
        const response = await fetch(langFile)
        const translation = await response.json()

        Object.entries(translation[opt]).forEach(([key, value]) => {
            document.querySelector(`#${key}`).innerHTML = value
        });
    } catch(error) {
        console.log("Unable to load translation: ", error)
    }

}