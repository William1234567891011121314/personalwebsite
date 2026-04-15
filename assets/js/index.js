const spanNav = document.querySelector("span#nav")
const ptBt = document.querySelector("button#pt")
const enBt = document.querySelector("button#en")

loadComponent(spanNav, "../../components/nav.html")

enBt.onclick = async () => {
    await loadLanguage(0, "../../languages/index.json")
    await loadLanguage(0, "../../languages/nav.json")
}

ptBt.onclick = async () => {
    await loadLanguage(1, "../../languages/index.json")
    await loadLanguage(1, "../../languages/nav.json")
}

const lang = navigator.language.split("-")[0];

async function initialTranslateLoad() {
    if(lang == "pt"){
        await loadLanguage(1, "../../languages/index.json")
        await loadLanguage(1, "../../languages/nav.json")
    }else{
        await loadLanguage(0, "../../languages/index.json")
        await loadLanguage(0, "../../languages/nav.json")
    }
}
initialTranslateLoad()