function render(reactElement, root){
   /*
   const domElement = document.createElement
    (reactElement.type)
    domElement.innerHTML = reactElement.Children
    domElement.setAttribute('href', reactElement.props.href)
    domElement.setAttribute('target', reactElement.props.target)

    root.appendChild(domElement)
     */

    const domElement = document.createElement(reactElement.type)
    domElement.innerHTML = reactElement.Children
    for (const prop in reactElement.props) {
        if (prop === 'children') continue
        domElement.setAttribute(prop, reactElement.props[prop])
    }

    root.appendChild(domElement)
}


const reactElement = {
    type: "a",
    props:{
        href: "https://google.com",
        target: "_blank"
    },
    Children: "click me"
}


const root = document.getElementById("root")

render(reactElement, root)