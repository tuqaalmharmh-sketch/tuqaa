function zoomIn(){
document.body.style.zoom="110%"
}

function zoomOut(){
document.body.style.zoom="90%"
}

function searchSite(){
var input=document.getElementById("search").value.toLowerCase()
var cards=document.getElementsByClassName("card")

for(var i=0;i<cards.length;i++){
var title=cards[i].innerText.toLowerCase()

if(title.includes(input)){
cards[i].style.display="block"
}else{
cards[i].style.display="none"
}
}
}
function translatePage(lang){

if(lang=="en"){
document.getElementById("title-games").innerText="Pet Games"
document.getElementById("text-games").innerText="Playing games with pets helps them stay active and happy. Toys such as balls ropes and chew toys are important for their physical and mental health."

document.getElementById("title-food").innerText="Pet Food"
document.getElementById("text-food").innerText="Healthy food is very important for pets. Good nutrition helps animals grow strong and stay healthy. Always choose high quality food with natural ingredients."

document.getElementById("title-contact").innerText="Contact Us"
document.getElementById("text-contact").innerText="You can contact us anytime for questions about pets food or care. Our team is ready to help you choose the best products for your pets."
}

if(lang=="ar"){
document.getElementById("title-games").innerText="العاب الحيوانات"
document.getElementById("text-games").innerText="اللعب مع الحيوانات الاليفه يساعدها على النشاط والسعاده الالعاب مثل الكرات والحبال والعاب المضغ مهمه لصحتها الجسديه والعقليه"

document.getElementById("title-food").innerText="طعام الحيوانات"
document.getElementById("text-food").innerText="الطعام الصحي مهم جدا للحيوانات الاليفه الغذاء الجيد يساعد الحيوان على النمو والبقاء بصحه جيده لذلك يجب اختيار طعام بجوده عاليه ومكونات طبيعيه"

document.getElementById("title-contact").innerText="تواصل معنا"
document.getElementById("text-contact").innerText="يمكنكم التواصل معنا في اي وقت للاستفسار عن الحيوانات او الطعام او العنايه بها فريقنا جاهز لمساعدتكم في اختيار افضل المنتجات لحيواناتكم"
}

}