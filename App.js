/*
<div class="parent">
    <div class="child">
        <div class="heading">
        </div>
    </div>
</div>

const parent is a React Element(an Object) => becomes a HTML element which browser understands
*/


const parent = React.createElement("div", {className: "parent"}, [
    React.createElement("div", {className: "child"}, [
        React.createElement("h1", {className: "heading"}, "I am a H1 tag"), 
        React.createElement("h2", {className: "heading"}, "I am a H2 tag")
    ]),
    React.createElement("div", {className: "child2"}, [
        React.createElement("h1", {className: "heading"}, "I am a H1 tag"),  
        React.createElement("h2", {className: "heading"}, "I am a H2 tag")
    ])
]);

console.log(parent);

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(parent);