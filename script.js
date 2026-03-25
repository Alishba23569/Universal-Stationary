
function showDetails(title, description) {
    document.getElementById("modalTitle").innerText = title;
    document.getElementById("modalBody").innerText = description;

    var myModal = new bootstrap.Modal(document.getElementById('productModal'));
    myModal.show();
}
// compapre product data//
var product=[{
    "id":0,
    "tittle":"",
    "price":"",
    "description":"",
    "brand":"",
    "image":"Assets/Images/default.png"
},{
       "id":1,
    "tittle":"Colorpencils",
    "price":"1,550",
    "description":"Smooth color laydown for school at and sketching",
    "brand":"dollar",
    "image":"Assets/brand product/dollar product/colorpencil1.png"
    
},{
    "id":2,
    "tittle":"Colorpencils",
    "price":"1,250",
    "description":"Smooth color laydown for school at and sketching",
    "brand":"paino",
    "image":"Assets/brand product/dollar product/colorpencil1.png"
},{
    "id":3,
    "tittle":"",
    "price":"",
    "description":"",
    "brand":"",
    "image":"Assets/Images/default.png"
},{
       "id":4,
    "tittle":"Colorpencils",
    "price":"1,550",
    "description":"Smooth color laydown for school at and sketching",
    "brand":"dollar",
    "image":"Assets/brand product/dollar product/colorpencil1.png"
    
},{
    "id":5,
    "tittle":"Colorpencils",
    "price":"1,250",
    "description":"Smooth color laydown for school at and sketching",
    "brand":"paino",
    "image":"Assets/brand product/dollar product/colorpencil1.png"
},{
    "id":6,
    "tittle":"",
    "price":"",
    "description":"",
    "brand":"",
    "image":"Assets/Images/default.png"
},{
       "id":7,
    "tittle":"Colorpencils",
    "price":"1,550",
    "description":"Smooth color laydown for school at and sketching",
    "brand":"dollar",
    "image":"Assets/brand product/dollar product/colorpencil1.png"
    
},{
    "id":8,
    "tittle":"Colorpencils",
    "price":"1,250",
    "description":"Smooth color laydown for school at and sketching",
    "brand":"paino",
    "image":"Assets/brand product/dollar product/colorpencil1.png"
},{
    "id":9,
    "tittle":"",
    "price":"",
    "description":"",
    "brand":"",
    "image":"Assets/Images/default.png"
},{
       "id":10,
    "tittle":"Colorpencils",
    "price":"1,550",
    "description":"Smooth color laydown for school at and sketching",
    "brand":"dollar",
    "image":"Assets/brand product/dollar product/colorpencil1.png"
    
},{
    "id":11,
    "tittle":"Colorpencils",
    "price":"1,250",
    "description":"Smooth color laydown for school at and sketching",
    "brand":"paino",
    "image":"Assets/brand product/dollar product/colorpencil1.png"
},{
    "id":12,
    "tittle":"",
    "price":"",
    "description":"",
    "brand":"",
    "image":"Assets/Images/default.png"
},{
       "id":13,
    "tittle":"Colorpencils",
    "price":"1,550",
    "description":"Smooth color laydown for school at and sketching",
    "brand":"dollar",
    "image":"Assets/brand product/dollar product/colorpencil1.png"
    
},{
    "id":14,
    "tittle":"Colorpencils",
    "price":"1,250",
    "description":"Smooth color laydown for school at and sketching",
    "brand":"paino",
    "image":"Assets/brand product/dollar product/colorpencil1.png"
},{
    "id":15,
    "tittle":"Colorpencils",
    "price":"1,250",
    "description":"Smooth color laydown for school at and sketching",
    "brand":"paino",
    "image":"Assets/brand product/dollar product/colorpencil1.png"
},{
    "id":16,
    "tittle":"Colorpencils",
    "price":"1,250",
    "description":"Smooth color laydown for school at and sketching",
    "brand":"paino",
    "image":"Assets/brand product/dollar product/colorpencil1.png"
}
]

// Normalize legacy fields used by compare page.
product = product.map(function (item) {
    return Object.assign({}, item, {
        title: item.title || item.tittle || ""
    });
});

// Compare Catalog Start
var compareCatalog = [
    {
        "title":  "Mercury school bags",
        "brand":  "Mercury",
        "category":  "School Supplies",
        "description":  "Smooth color laydown for school art and sketching.",
        "price":  "PKR 1,250",
        "image":  "Assets/brand product/mercury product/school1.PNG",
        "detailPage":  "products detail/bag-mercury-mercury.html"
    },
    {
        "title":  "Piano Color Pencils - 12 Shades",
        "brand":  "Piano",
        "category":  "School Supplies",
        "description":  "Smooth color laydown for school art and sketching.",
        "price":  "PKR 1,250",
        "image":  "Assets/brand product/paino product/schoolbag1.PNG",
        "detailPage":  "products detail/bag-piano-piano.html"
    },
    {
        "title":  "Luxury School Bag",
        "brand":  "Universal",
        "category":  "General",
        "description":  "Quality stationery item for daily use.",
        "price":  "PKR 4,950",
        "image":  "Assets/Product/bags/Documents/bags1.png",
        "detailPage":  "products detail/bag-universal-universal.html"
    },
    {
        "title":  "School Bags",
        "brand":  "Dollar",
        "category":  "School Supplies",
        "description":  "Smooth color laydown for school art and sketching.",
        "price":  "PKR 1,250",
        "image":  "Assets/brand product/dollar product/schoolbag1.PNG",
        "detailPage":  "products detail/bags-dollar-dollar.html"
    },
    {
        "title":  "mercury Spiral Notebook - A5",
        "brand":  "Mercury",
        "category":  "Notebooks",
        "description":  "Compact ruled notebook for classes and daily notes.",
        "price":  "PKR 1,250",
        "image":  "Assets/brand product/mercury product/notebook1.png",
        "detailPage":  "products detail/book1-mercury-mercury.html"
    },
    {
        "title":  "Piano Spiral Notebook - A5",
        "brand":  "Piano",
        "category":  "Notebooks",
        "description":  "Compact ruled notebook for classes and daily notes.",
        "price":  "PKR 1,250",
        "image":  "Assets/brand product/paino product/notebook1.PNG",
        "detailPage":  "products detail/book1-piano-piano.html"
    },
    {
        "title":  "Spiral Notebook - A5",
        "brand":  "Dollar",
        "category":  "Notebooks",
        "description":  "Compact ruled notebook for classes and daily notes.",
        "price":  "PKR 1,250",
        "image":  "Assets/brand product/dollar product/notebook1.png",
        "detailPage":  "products detail/book1-dollar-dollar.html"
    },
    {
        "title":  "Mercury Hard Cover Register",
        "brand":  "Mercury",
        "category":  "Notebooks",
        "description":  "Durable pages for long-term subject-wise records.",
        "price":  "PKR 1,250",
        "image":  "Assets/brand product/mercury product/notebook2.png",
        "detailPage":  "products detail/book2-mercury-mercury.html"
    },
    {
        "title":  "Piano Hard Cover Register",
        "brand":  "Piano",
        "category":  "Notebooks",
        "description":  "Durable pages for long-term subject-wise records.",
        "price":  "PKR 1,250",
        "image":  "Assets/brand product/paino product/notebook2.PNG",
        "detailPage":  "products detail/book2-piano-piano.html"
    },
    {
        "title":  "Best Sheet Notebook",
        "brand":  "Dollar",
        "category":  "Notebooks",
        "description":  "Durable pages for long-term subject-wise records.",
        "price":  "PKR 1,50",
        "image":  "Assets/brand product/dollar product/notebook2.png",
        "detailPage":  "products detail/book2-dollar-dollar.html"
    },
    {
        "title":  "Piano Soft Cover Notebook Set",
        "brand":  "Mercury",
        "category":  "Notebooks",
        "description":  "Value pack notebooks ideal for school and tuition.",
        "price":  "PKR 1,250",
        "image":  "Assets/brand product/mercury product/notebook3.png",
        "detailPage":  "products detail/book3-mercury-mercury.html"
    },
    {
        "title":  "Piano Soft Cover Notebook Set",
        "brand":  "Piano",
        "category":  "Notebooks",
        "description":  "Value pack notebooks ideal for school and tuition.",
        "price":  "PKR 1,250",
        "image":  "Assets/brand product/paino product/notebook3.PNG",
        "detailPage":  "products detail/book3-piano-piano.html"
    },
    {
        "title":  "Premium Notebook",
        "brand":  "Dollar",
        "category":  "Notebooks",
        "description":  "Value pack notebooks ideal for school and tuition.",
        "price":  "PKR 1,250",
        "image":  "Assets/brand product/dollar product/notebook3.png",
        "detailPage":  "products detail/book3-dollar-dollar.html"
    },
    {
        "title":  "Mercury bottles",
        "brand":  "Mercury",
        "category":  "School Supplies",
        "description":  "Crisp dark lines for exams, reports, and office use.",
        "price":  "PKR 1,250",
        "image":  "Assets/Product/box/bottle/Document/bottle1.png",
        "detailPage":  "products detail/bottle-mercury-mercury.html"
    },
    {
        "title":  "Piano Color Pencils - 24 Shades",
        "brand":  "Piano",
        "category":  "School Supplies",
        "description":  "Extended shade range for illustrations and projects.",
        "price":  "PKR 1,250",
        "image":  "Assets/brand product/paino product/schoolbottle1.PNG",
        "detailPage":  "products detail/bottle-piano-piano.html"
    },
    {
        "title":  "Best Quality Bottles",
        "brand":  "Dollar",
        "category":  "School Supplies",
        "description":  "Extended shade range for illustrations and projects.",
        "price":  "PKR N/A",
        "image":  "Assets/brand product/dollar product/schoolbottle1.PNG",
        "detailPage":  "products detail/bottle-dollar-dollar.html"
    },
    {
        "title":  "Premium Water Bottle",
        "brand":  "Universal",
        "category":  "General",
        "description":  "Quality stationery item for daily use.",
        "price":  "PKR 1,800",
        "image":  "Assets/Product/box/bottle/Document/bottle1.png",
        "detailPage":  "products detail/bottle-universal-universal.html"
    },
    {
        "title":  "24 Paints Brush",
        "brand":  "Universal",
        "category":  "Art Supplies",
        "description":  "24 brushes create the wooden and most beautiful brushes.",
        "price":  "PKR 2,250",
        "image":  "Assets/brand product/categories product/brush.png",
        "detailPage":  "products detail/brushc-universal-universal.html"
    },
    {
        "title":  "Premium brush stand",
        "brand":  "Universal",
        "category":  "Art Supplies",
        "description":  "most popular and very help full brush stand.",
        "price":  "PKR 1,250",
        "image":  "Assets/brand product/categories product/brush stand.jpg",
        "detailPage":  "products detail/brushstand-universal-universal.html"
    },
    {
        "title":  "Best Quality calculator",
        "brand":  "Universal",
        "category":  "Office Supplies",
        "description":  "best screen calculator and smooth touch.",
        "price":  "PKR 3,250",
        "image":  "Assets/brand product/categories product/calculator.webp",
        "detailPage":  "products detail/calculatorc-universal-universal.html"
    },
    {
        "title":  "Most Beautiful Canvas Board",
        "brand":  "Universal",
        "category":  "Art Supplies",
        "description":  "Canva arts is most beautiful shape and design.",
        "price":  "PKR 2,250",
        "image":  "Assets/brand product/categories product/canvas.jpeg",
        "detailPage":  "products detail/canvac-universal-universal.html"
    },
    {
        "title":  "Mercury Clipers",
        "brand":  "Mercury",
        "category":  "Office Supplies",
        "description":  "Bright metallic tones for cards, crafts, and highlights.",
        "price":  "PKR 1,250",
        "image":  "Assets/brand product/mercury product/office6.png",
        "detailPage":  "products detail/clip-mercury-mercury.html"
    },
    {
        "title":  "Piano Metallic Pencils",
        "brand":  "Piano",
        "category":  "Office Supplies",
        "description":  "Bright metallic tones for cards, crafts, and highlights.",
        "price":  "PKR 1,250",
        "image":  "Assets/brand product/paino product/office6.png",
        "detailPage":  "products detail/clip-piano-piano.html"
    },
    {
        "title":  "clipers",
        "brand":  "Dollar",
        "category":  "Office Supplies",
        "description":  "Bright metallic tones for cards, crafts, and highlights.",
        "price":  "PKR 1,250",
        "image":  "Assets/brand product/dollar product/officesupply6.png",
        "detailPage":  "products detail/clipo-universal-universal.html"
    },
    {
        "title":  "Piano Color Pencils - 24 Shades",
        "brand":  "Piano",
        "category":  "Colorful Pencils",
        "description":  "Extended shade range for illustrations and projects.",
        "price":  "PKR 1,250",
        "image":  "Assets/brand product/paino product/colorpencil2.PNG",
        "detailPage":  "products detail/colo2-piano-piano.html"
    },
    {
        "title":  "Mercury Color Pencils - 12 Shades",
        "brand":  "Mercury",
        "category":  "Colorful Pencils",
        "description":  "Smooth color laydown for school art and sketching.",
        "price":  "PKR 1,250",
        "image":  "Assets/brand product/mercury product/colorpencil1.png",
        "detailPage":  "products detail/color1-mercury-mercury.html"
    },
    {
        "title":  "Piano Color Pencils - 12 Shades",
        "brand":  "Piano",
        "category":  "Colorful Pencils",
        "description":  "Smooth color laydown for school art and sketching.",
        "price":  "PKR 1,250",
        "image":  "Assets/brand product/paino product/colorpencil1.PNG",
        "detailPage":  "products detail/color1-piano-piano.html"
    },
    {
        "title":  "Color1c - Universal",
        "brand":  "Universal",
        "category":  "Colorful Pencils",
        "description":  "Smooth and vibrant coloring tool for drawing and classroom work.",
        "price":  "PKR 2,450",
        "image":  "Assets/Images/default.png",
        "detailPage":  "products detail/color1c-universal-universal.html"
    },
    {
        "title":  "Colorpencils best shades",
        "brand":  "Dollar",
        "category":  "Colorful Pencils",
        "description":  "Smooth color laydown for school art and sketching.",
        "price":  "PKR 1,550",
        "image":  "Assets/brand product/dollar product/colorpencil2.png",
        "detailPage":  "products detail/color1-dollar-dollar.html"
    },
    {
        "title":  "Mercury Color Pencils - 24 Shades",
        "brand":  "Mercury",
        "category":  "Colorful Pencils",
        "description":  "Extended shade range for illustrations and projects.",
        "price":  "PKR 1,250",
        "image":  "Assets/brand product/mercury product/colopencil2.png",
        "detailPage":  "products detail/color2-mercury-mercury.html"
    },
    {
        "title":  "Color2c - Universal",
        "brand":  "Universal",
        "category":  "Colorful Pencils",
        "description":  "Smooth and vibrant coloring tool for drawing and classroom work.",
        "price":  "PKR 2,450",
        "image":  "Assets/Images/default.png",
        "detailPage":  "products detail/color2c-universal-universal.html"
    },
    {
        "title":  "Color Pencils - 24 Shades",
        "brand":  "Dollar",
        "category":  "Colorful Pencils",
        "description":  "Extended shade range for illustrations and projects.",
        "price":  "PKR 1,50",
        "image":  "Assets/brand product/dollar product/colorpencil1.png",
        "detailPage":  "products detail/color2-dollar-dollar.html"
    },
    {
        "title":  "Mercury Metallic Pencils",
        "brand":  "Mercury",
        "category":  "Colorful Pencils",
        "description":  "Bright metallic tones for cards, crafts, and highlights.",
        "price":  "PKR 1,250",
        "image":  "Assets/brand product/mercury product/colorpencil3.png",
        "detailPage":  "products detail/color3-mercury-mercury.html"
    },
    {
        "title":  "Piano Metallic Pencils",
        "brand":  "Piano",
        "category":  "Colorful Pencils",
        "description":  "Bright metallic tones for cards, crafts, and highlights.",
        "price":  "PKR 1,250",
        "image":  "Assets/brand product/paino product/colorpencil3.PNG",
        "detailPage":  "products detail/color3-piano-piano.html"
    },
    {
        "title":  "Color3c - Universal",
        "brand":  "Universal",
        "category":  "Colorful Pencils",
        "description":  "Smooth and vibrant coloring tool for drawing and classroom work.",
        "price":  "PKR 2,450",
        "image":  "Assets/Images/default.png",
        "detailPage":  "products detail/color3c-universal-universal.html"
    },
    {
        "title":  "Colorpencil Metallic Pencils",
        "brand":  "Dollar",
        "category":  "Colorful Pencils",
        "description":  "Bright metallic tones for cards, crafts, and highlights.",
        "price":  "PKR 1,250",
        "image":  "Assets/brand product/dollar product/colorpencil3.png",
        "detailPage":  "products detail/color3-dollar-dollar.html"
    },
    {
        "title":  "Colorc - Universal",
        "brand":  "Universal",
        "category":  "Colorful Pencils",
        "description":  "Smooth and vibrant coloring tool for drawing and classroom work.",
        "price":  "N/A",
        "image":  "Assets/Images/default.png",
        "detailPage":  "products detail/colorc-universal-universal.html"
    },
    {
        "title":  "Eraserc - Universal",
        "brand":  "Universal",
        "category":  "Colorful Pencils",
        "description":  "Smooth and vibrant coloring tool for drawing and classroom work.",
        "price":  "PKR 2,450",
        "image":  "Assets/Images/default.png",
        "detailPage":  "products detail/eraserc-universal-universal.html"
    },
    {
        "title":  "Mercury foldes file",
        "brand":  "Mercury",
        "category":  "Office Supplies",
        "description":  "Smooth color laydown for school art and sketching.",
        "price":  "PKR 1,250",
        "image":  "Assets/brand product/mercury product/office4.png",
        "detailPage":  "products detail/folder-mercury-mercury.html"
    },
    {
        "title":  "Piano Color Pencils - 12 Shades",
        "brand":  "Piano",
        "category":  "Office Supplies",
        "description":  "Smooth color laydown for school art and sketching.",
        "price":  "PKR 1,250",
        "image":  "Assets/brand product/paino product/office4.png",
        "detailPage":  "products detail/folder-piano-piano.html"
    },
    {
        "title":  "Best folders",
        "brand":  "Dollar",
        "category":  "Office Supplies",
        "description":  "Smooth color laydown for school art and sketching.",
        "price":  "PKR 1,250",
        "image":  "Assets/brand product/dollar product/officesupply4.png",
        "detailPage":  "products detail/foldero-universal-universal.html"
    },
    {
        "title":  "Gel - Universal",
        "brand":  "Universal",
        "category":  "Gel Pens",
        "description":  "Smooth-flow gel pen product for clean writing and highlights.",
        "price":  "PKR 2,450",
        "image":  "Assets/Images/default.png",
        "detailPage":  "products detail/gel-universal-universal.html"
    },
    {
        "title":  "Gel - Piano",
        "brand":  "Piano",
        "category":  "Gel Pens",
        "description":  "Smooth-flow gel pen product for clean writing and highlights.",
        "price":  "PKR 2,450",
        "image":  "Assets/Images/default.png",
        "detailPage":  "products detail/gel-piano-piano.html"
    },
    {
        "title":  "Mercury Gel Pen - Blue",
        "brand":  "Mercury",
        "category":  "Gel Pens",
        "description":  "Fast-drying ink with smooth and clean writing flow.",
        "price":  "PKR 1,250",
        "image":  "Assets/brand product/mercury product/gelpen1.png",
        "detailPage":  "products detail/gel-penm-universal-universal.html"
    },
    {
        "title":  "Piano Gel Pen - Blue",
        "brand":  "Piano",
        "category":  "Gel Pens",
        "description":  "Fast-drying ink with smooth and clean writing flow.",
        "price":  "PKR 1,250",
        "image":  "Assets/brand product/paino product/gelpen1.PNG",
        "detailPage":  "products detail/gel1-piano-piano.html"
    },
    {
        "title":  "Mercury Gel Pen - Black",
        "brand":  "Mercury",
        "category":  "Gel Pens",
        "description":  "Crisp dark lines for exams, reports, and office use.",
        "price":  "PKR 1,250",
        "image":  "Assets/brand product/mercury product/gelpen2.png",
        "detailPage":  "products detail/gel2-mercury-mercury.html"
    },
    {
        "title":  "Piano Gel Pen - Black",
        "brand":  "Piano",
        "category":  "Gel Pens",
        "description":  "Crisp dark lines for exams, reports, and office use.",
        "price":  "PKR 1,250",
        "image":  "Assets/brand product/paino product/gelpen2.PNG",
        "detailPage":  "products detail/gel2-piano-piano.html"
    },
    {
        "title":  "Piano Gel Pen Pack - 10",
        "brand":  "Mercury",
        "category":  "Gel Pens",
        "description":  "Mixed ink colors for notes, journaling, and planning.",
        "price":  "PKR 1,250",
        "image":  "Assets/brand product/mercury product/gelpen3.png",
        "detailPage":  "products detail/gel3-mercury-mercury.html"
    },
    {
        "title":  "Piano Gel Pen Pack - 10",
        "brand":  "Piano",
        "category":  "Gel Pens",
        "description":  "Mixed ink colors for notes, journaling, and planning.",
        "price":  "PKR 1,250",
        "image":  "Assets/brand product/paino product/gelpen3.PNG",
        "detailPage":  "products detail/gel3-piano-piano.html"
    },
    {
        "title":  "Gel Pens",
        "brand":  "Dollar",
        "category":  "School Supplies",
        "description":  "Fast-drying ink with smooth and clean writing flow.",
        "price":  "PKR N/A",
        "image":  "Assets/brand product/dollar product/schoolpencil1.PNG",
        "detailPage":  "products detail/gelpen-dollar-dollar.html"
    },
    {
        "title":  "New Gel pen",
        "brand":  "Dollar",
        "category":  "Gel Pens",
        "description":  "Fast-drying ink with smooth and clean writing flow.",
        "price":  "PKR 1,250",
        "image":  "Assets/brand product/dollar product/gel pen1.png",
        "detailPage":  "products detail/gelpen1-dollar-dollar.html"
    },
    {
        "title":  "Best gel pens",
        "brand":  "Dollar",
        "category":  "Gel Pens",
        "description":  "Crisp dark lines for exams, reports, and office use.",
        "price":  "PKR 1,250",
        "image":  "Assets/brand product/dollar product/gelpen2.png",
        "detailPage":  "products detail/gelpen2-dollar-dollar.html"
    },
    {
        "title":  "premium gel pens",
        "brand":  "Dollar",
        "category":  "Gel Pens",
        "description":  "Mixed ink colors for notes, journaling, and planning.",
        "price":  "PKR 1,250",
        "image":  "Assets/brand product/dollar product/gelpen3.png",
        "detailPage":  "products detail/gelpen3-dollar-dollar.html"
    },
    {
        "title":  "Luxury Ball Pen",
        "brand":  "Universal",
        "category":  "General",
        "description":  "Quality stationery item for daily use.",
        "price":  "PKR 650",
        "image":  "Assets/Product/pen/document/gel pen1.PNG",
        "detailPage":  "products detail/gelpen-universal-universal.html"
    },
    {
        "title":  "Mercury geometry box",
        "brand":  "Mercury",
        "category":  "School Supplies",
        "description":  "Extended shade range for illustrations and projects.",
        "price":  "PKR 1,250",
        "image":  "Assets/brand product/mercury product/geometry box.PNG",
        "detailPage":  "products detail/geometry-mercury-mercury.html"
    },
    {
        "title":  "Piano Metallic Pencils",
        "brand":  "Piano",
        "category":  "School Supplies",
        "description":  "Bright metallic tones for cards, crafts, and highlights.",
        "price":  "PKR 1,250",
        "image":  "Assets/brand product/paino product/schoolbox1.png",
        "detailPage":  "products detail/geometry-piano-piano.html"
    },
    {
        "title":  "Premium Geometry Box",
        "brand":  "Dollar",
        "category":  "School Supplies",
        "description":  "Bright metallic tones for cards, crafts, and highlights.",
        "price":  "PKR N/A",
        "image":  "Assets/brand product/dollar product/schoolgeometry1.PNG",
        "detailPage":  "products detail/geometry-dollar-dollar.html"
    },
    {
        "title":  "Pencil Metallic Pencils",
        "brand":  "Mercury",
        "category":  "School Supplies",
        "description":  "Bright metallic tones for cards, crafts, and highlights.",
        "price":  "PKR 1,250",
        "image":  "Assets/brand product/mercury product/pencil1.PNG",
        "detailPage":  "products detail/grl1-mercury-mercury.html"
    },
    {
        "title":  "Pencil Holder",
        "brand":  "Universal",
        "category":  "General",
        "description":  "Quality stationery item for daily use.",
        "price":  "PKR 780",
        "image":  "Assets/Product/pencil holder/Documents/holder1.PNG",
        "detailPage":  "products detail/holder-universal-universal.html"
    },
    {
        "title":  "Piano Color Pencils - 24 Shades",
        "brand":  "Piano",
        "category":  "Office Supplies",
        "description":  "Extended shade range for illustrations and projects.",
        "price":  "PKR 1,250",
        "image":  "Assets/brand product/paino product/office2.png",
        "detailPage":  "products detail/keyboard-piano-piano.html"
    },
    {
        "title":  "Mercury keyboard",
        "brand":  "Mercury",
        "category":  "Office Supplies",
        "description":  "Extended keyboard for illustrations and projects.",
        "price":  "PKR 1,250",
        "image":  "Assets/brand product/mercury product/office2.png",
        "detailPage":  "products detail/keyboardm-universal-universal.html"
    },
    {
        "title":  "Clipboard",
        "brand":  "Dollar",
        "category":  "Office Supplies",
        "description":  "Extended shade range for illustrations and projects.",
        "price":  "PKR 1,250",
        "image":  "Assets/brand product/dollar product/officesupply2.png",
        "detailPage":  "products detail/keyboardo-universal-universal.html"
    },
    {
        "title":  "Hard Cover Notebook",
        "brand":  "Universal",
        "category":  "General",
        "description":  "Quality stationery item for daily use.",
        "price":  "PKR 1,150",
        "image":  "Assets/Product/note book/documents/notebook1.PNG",
        "detailPage":  "products detail/notebook-universal-universal.html"
    },
    {
        "title":  "BEST QUALITY PAINTS",
        "brand":  "Universal",
        "category":  "Art Supplies",
        "description":  "SMOOTH structure paints with 24 colors.",
        "price":  "PKR 2,250",
        "image":  "Assets/brand product/categories product/paints.png",
        "detailPage":  "products detail/paintc-universal-universal.html"
    },
    {
        "title":  "Premium Paint Set",
        "brand":  "Universal",
        "category":  "General",
        "description":  "Quality stationery item for daily use.",
        "price":  "PKR 2,450",
        "image":  "Assets/Product/Art supplies/paint 1.PNG",
        "detailPage":  "products detail/paint-universal-universal.html"
    },
    {
        "title":  "Piano Gel Pen - Blue",
        "brand":  "Piano",
        "category":  "School Supplies",
        "description":  "Fast-drying ink with smooth and clean writing flow.",
        "price":  "PKR 1,250",
        "image":  "Assets/brand product/paino product/schoolpencil1.PNG",
        "detailPage":  "products detail/penc-universal-universal.html"
    },
    {
        "title":  "Pencilc - Universal",
        "brand":  "Universal",
        "category":  "Colorful Pencils",
        "description":  "Smooth and vibrant coloring tool for drawing and classroom work.",
        "price":  "PKR 2,450",
        "image":  "Assets/Images/default.png",
        "detailPage":  "products detail/pencilc-universal-universal.html"
    },
    {
        "title":  "HIGHLIGHTER 6 COLORS",
        "brand":  "Universal",
        "category":  "Office Supplies",
        "description":  "Best quality for highlighters mark the important text.",
        "price":  "PKR 1,250",
        "image":  "Assets/brand product/categories product/highlighters.webp",
        "detailPage":  "products detail/pencilstand-universal-universal.html"
    },
    {
        "title":  "Mercury pouch",
        "brand":  "Mercury",
        "category":  "School Supplies",
        "description":  "Fast-drying ink with smooth and clean writing flow.",
        "price":  "PKR 1,250",
        "image":  "Assets/brand product/mercury product/pouch1.PNG",
        "detailPage":  "products detail/pouch-mercury-mercury.html"
    },
    {
        "title":  "Piano Gel Pen - Black",
        "brand":  "Piano",
        "category":  "School Supplies",
        "description":  "Crisp dark lines for exams, reports, and office use.",
        "price":  "PKR 1,250",
        "image":  "Assets/brand product/paino product/schoolpouch1.png",
        "detailPage":  "products detail/pouch-piano-piano.html"
    },
    {
        "title":  "School Pouchs",
        "brand":  "Dollar",
        "category":  "School Supplies",
        "description":  "Crisp dark lines for exams, reports, and office use.",
        "price":  "PKR N/A",
        "image":  "Assets/brand product/dollar product/schoolpouch1.PNG",
        "detailPage":  "products detail/pouch-dollar-dollar.html"
    },
    {
        "title":  "Pouchc - Universal",
        "brand":  "Universal",
        "category":  "School Supplies",
        "description":  "Durable school-use item built for everyday student routines.",
        "price":  "PKR 2,450",
        "image":  "Assets/Images/default.png",
        "detailPage":  "products detail/pouchc-universal-universal.html"
    },
    {
        "title":  "Geometry Box",
        "brand":  "Universal",
        "category":  "General",
        "description":  "Quality stationery item for daily use.",
        "price":  "PKR 1,250",
        "image":  "Assets/Product/box/Document/box1.png",
        "detailPage":  "products detail/pouch-universal-universal.html"
    },
    {
        "title":  "Rulerc - Universal",
        "brand":  "Universal",
        "category":  "Colorful Pencils",
        "description":  "Smooth and vibrant coloring tool for drawing and classroom work.",
        "price":  "PKR 2,450",
        "image":  "Assets/Images/default.png",
        "detailPage":  "products detail/rulerc-universal-universal.html"
    },
    {
        "title":  "Mercury shapner",
        "brand":  "Mercury",
        "category":  "School Supplies",
        "description":  "Mixed ink colors for notes, journaling, and planning.",
        "price":  "PKR 1,250",
        "image":  "Assets/brand product/mercury product/shapner1.PNG",
        "detailPage":  "products detail/shapner-mercury-mercury.html"
    },
    {
        "title":  "Piano Gel Pen Pack - 10",
        "brand":  "Piano",
        "category":  "School Supplies",
        "description":  "Mixed ink colors for notes, journaling, and planning.",
        "price":  "PKR 1,250",
        "image":  "Assets/brand product/paino product/schoolshapner1.PNG",
        "detailPage":  "products detail/shapner-piano-piano.html"
    },
    {
        "title":  "Pack shapners pieces",
        "brand":  "Dollar",
        "category":  "School Supplies",
        "description":  "Mixed ink colors for notes, journaling, and planning.",
        "price":  "PKR N/A",
        "image":  "Assets/brand product/dollar product/schoolshapner1.PNG",
        "detailPage":  "products detail/shapner-dollar-dollar.html"
    },
    {
        "title":  "Shapnerc - Universal",
        "brand":  "Universal",
        "category":  "School Supplies",
        "description":  "Durable school-use item built for everyday student routines.",
        "price":  "PKR 2,450",
        "image":  "Assets/Images/default.png",
        "detailPage":  "products detail/shapnerc-universal-universal.html"
    },
    {
        "title":  "Piano Metallic Pencils",
        "brand":  "Piano",
        "category":  "Office Supplies",
        "description":  "Bright metallic tones for cards, crafts, and highlights.",
        "price":  "PKR 1,250",
        "image":  "Assets/brand product/paino product/office3.png",
        "detailPage":  "products detail/sheet-piano-piano.html"
    },
    {
        "title":  "Mercury dairy sheets",
        "brand":  "Mercury",
        "category":  "Office Supplies",
        "description":  "Bright metallic tones for cards, crafts, and highlights.",
        "price":  "PKR 1,250",
        "image":  "Assets/brand product/mercury product/office3.png",
        "detailPage":  "products detail/sheetm-universal-universal.html"
    },
    {
        "title":  "Diary sheets",
        "brand":  "Dollar",
        "category":  "Office Supplies",
        "description":  "Bright metallic tones for cards, crafts, and highlights.",
        "price":  "PKR 1,250",
        "image":  "Assets/brand product/dollar product/officesupply3.png",
        "detailPage":  "products detail/sheeto-universal-universal.html"
    },
    {
        "title":  "Sheetsc - Universal",
        "brand":  "Universal",
        "category":  "Office Supplies",
        "description":  "Reliable office product for daily organization and productivity.",
        "price":  "PKR 2,450",
        "image":  "Assets/Images/default.png",
        "detailPage":  "products detail/sheetsc-universal-universal.html"
    },
    {
        "title":  "Mercury stands folder",
        "brand":  "Mercury",
        "category":  "Office Supplies",
        "description":  "Extended shade range for illustrations and projects.",
        "price":  "PKR 1,250",
        "image":  "Assets/brand product/mercury product/office5.png",
        "detailPage":  "products detail/stand-mercury-mercury.html"
    },
    {
        "title":  "Piano Color Pencils - 24 Shades",
        "brand":  "Piano",
        "category":  "Office Supplies",
        "description":  "Extended shade range for illustrations and projects.",
        "price":  "PKR 1,250",
        "image":  "Assets/brand product/paino product/office5.png",
        "detailPage":  "products detail/stand-piano-piano.html"
    },
    {
        "title":  "Folder stand",
        "brand":  "Dollar",
        "category":  "Office Supplies",
        "description":  "Extended shade range for illustrations and projects.",
        "price":  "PKR 1,250",
        "image":  "Assets/brand product/dollar product/officesupply5.png",
        "detailPage":  "products detail/stando-universal-universal.html"
    },
    {
        "title":  "Piano Color Pencils - 12 Shades",
        "brand":  "Piano",
        "category":  "Office Supplies",
        "description":  "Smooth color laydown for school art and sketching.",
        "price":  "PKR 1,250",
        "image":  "Assets/brand product/paino product/office1.png",
        "detailPage":  "products detail/stapler-piano-piano.html"
    },
    {
        "title":  "BEST STAPLERS",
        "brand":  "Universal",
        "category":  "Office Supplies",
        "description":  "Best quality stapler with beautriful shape for staplers.",
        "price":  "PKR 2,250",
        "image":  "Assets/brand product/categories product/staplers.webp",
        "detailPage":  "products detail/staplerc-universal-universal.html"
    },
    {
        "title":  "Luxury Stapler",
        "brand":  "Universal",
        "category":  "General",
        "description":  "Quality stationery item for daily use.",
        "price":  "PKR 950",
        "image":  "Assets/Product/stapler/Document/stapler1.PNG",
        "detailPage":  "products detail/stapler-universal-universal.html"
    },
    {
        "title":  "Mercury Staplers",
        "brand":  "Mercury",
        "category":  "Office Supplies",
        "description":  "Best quality staplersa.",
        "price":  "PKR 1,250",
        "image":  "Assets/brand product/mercury product/office1.png",
        "detailPage":  "products detail/staplerm-universal-universal.html"
    },
    {
        "title":  "staplers",
        "brand":  "Dollar",
        "category":  "Office Supplies",
        "description":  "Smooth color laydown for school art and sketching.",
        "price":  "PKR 1,250",
        "image":  "Assets/brand product/dollar product/officesupply1.png",
        "detailPage":  "products detail/stapleroffice-universal-universal.html"
    },
    {
        "title":  "Premium Tier Desk",
        "brand":  "Universal",
        "category":  "General",
        "description":  "Quality stationery item for daily use.",
        "price":  "PKR 3,600",
        "image":  "Assets/Product/tier desk/documents/tier desk1.PNG",
        "detailPage":  "products detail/tier-universal-universal.html"
    },
    {
        "title":  "Paint Platte",
        "brand":  "Universal",
        "category":  "Art Supplies",
        "description":  "best quality platte and most beautiful shape design.",
        "price":  "PKR 250",
        "image":  "Assets/brand product/categories product/platte.png",
        "detailPage":  "products detail/trayc-universal-universal.html"
    },
    {
        "title":  "Water paints",
        "brand":  "Universal",
        "category":  "Art Supplies",
        "description":  "24 colors water paint and best quality paints.",
        "price":  "PKR 1,250",
        "image":  "Assets/brand product/categories product/waterpaints.jpg",
        "detailPage":  "products detail/warepaintc-universal-universal.html"
    }
];
// Compare Catalog End
