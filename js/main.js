// Select the Form element
var contactImgInput = document.getElementById("formFile");
var contactNameInput = document.getElementById("fullName");
var contactNumberInput = document.getElementById("number");
var contactEmailInput = document.getElementById("inputEmail");
var contactAdressInput = document.getElementById("inputAddress");
var contactGroupInput = document.getElementById("inputGroup");
var contactNoteInput = document.getElementById("inputNote");
var contactFavCheckInput = document.getElementById("favCheck");
var contactEmeCheckInput = document.getElementById("emeCheck");
 var containerDisplay = document.getElementById("display");
 var modalPopup = document.getElementById("addContactModal");
 var deleteConfirmModal = document.getElementById("deleteConfirmModal");
 var ContactName = document.getElementById("ContactName");
 var ContactNumber = document.getElementById("ContactNumber");
 var searchInput = document.getElementById("searchInput");

// save Button
var saveButton = document.getElementById("saveButton")


var contactList =  JSON.parse( localStorage.getItem("contacts")) || [];
console.log(contactList)
// ADD or UPDATE Contact
function addContact (){
    
   // Validate required fields
   var isValid = true;
   
   if(!contactNameInput.value.trim()){
      contactNameInput.classList.add("is-invalid");
      isValid = false;
   } else {
      contactNameInput.classList.remove("is-invalid");
   }
   
   if(!contactNumberInput.value.trim()){
      contactNumberInput.classList.add("is-invalid");
      isValid = false;
   } else {
      contactNumberInput.classList.remove("is-invalid");
   }
   
   if(!isValid){
      return;
   }
    
var ContactObj = {
    image : contactImgInput.value ,
    name : contactNameInput.value ,
    number :contactNumberInput.value  ,
    email : contactEmailInput.value ,
    address : contactAdressInput.value ,
    note : contactNoteInput.value,
    group : contactGroupInput.value ,
    favCheck : contactFavCheckInput.checked ,
    emeCheck : contactEmeCheckInput.checked 
}

   // Check if we're in edit mode or adding new

   if(isEditMode && updatedIndex !== null){
      updateContactInfo(updatedIndex);
   } else {
      contactList.push(ContactObj)
      localStorage.setItem( "contacts" , JSON.stringify(contactList) );
      displayContact();
      updateCount() ;
   }
   Swal.fire({
  position: "center",
  icon: "success",
  title: "Your Contact has been saved",
  showConfirmButton: false,
  timer: 1500
});
   // Reset form and flags
   clearForm();
   isEditMode = false;
   updatedIndex = null;
   
   // Close the modal
   bootstrap.Modal.getInstance(modalPopup).hide();
   
   console.log(ContactObj)

}

// Clear form function
function clearForm(){
    contactImgInput.value = "";
    contactNameInput.value = "";
    contactNumberInput.value = "";
    contactEmailInput.value = "";
    contactAdressInput.value = "";
    contactNoteInput.value = "";
    contactGroupInput.value = "";
    contactFavCheckInput.checked = false;
    contactEmeCheckInput.checked = false;
}

// KPIs 
function updateCount() {
    document.getElementById("total-value").innerHTML = contactList.length;
    document.getElementById("total-value2").innerHTML = contactList.length;
    updateFavCount();
    updateEmeCount();
}

function updateFavCount(){
    var favCount = contactList.filter(contact => contact.favCheck === true).length;
    document.querySelector(".fav-value").innerHTML = favCount;
}

function updateEmeCount(){
    var emeCount = contactList.filter(contact => contact.emeCheck === true).length;
    document.querySelector(".emergency-value").innerHTML = emeCount;
}    

// display Function
function displayContact(){
    var catrona = ""
    for(var i = 0; i<contactList.length ; i++ ){
         catrona += ` 
       
        <div class="col-lg-4">
          <div class="contact-card bg-white rounded-3 my-shadow p-3 mb-3">
            <!-- Header -->

            <div class="d-flex align-items-center gap-3 mb-2">
              <div
                class="contact-avatar rounded-2 d-flex align-items-center justify-content-center fw-bold text-white"
                style="
                  width: 45px;
                  height: 45px;
                  background: var(--icons-color);
                  font-size: 18px;
                "
              >
                ${contactList[i].name[0]}
              </div>
              <div>
                <p class="fw-bold mb-0 py-2"> ${contactList[i].name}</p>
                <p class="mb-0 text-sm secondary-color">
                  <i
                    class="fa-solid fa-phone"
                    style="color: var(--bg-blue-color); font-size: 11px"
                  ></i>
                  ${contactList[i].number}
                </p>
              </div>
            </div>

            <!-- Details -->
            <div class="d-flex flex-column gap-1 mb-3">
              <p class="mb-0 text-sm py-2">
                <i
                  class="fa-solid fa-envelope"
                  style="color: var(--icons-color); font-size: 11px"
                ></i>
                ${contactList[i].email}
              </p>
              <p class="mb-0 text-sm">
                <i
                  class="fa-solid fa-location-dot"
                  style="color: var(--greanColor); font-size: 11px"
                ></i>
                ${contactList[i].address}
              </p>
               <p class="mb-0 text-sm">
                <i
                  class="fa-solid fa-note-sticky"
                  style="color: var(--bg-blue-color); font-size: 11px"
                ></i>
                ${contactList[i].note}
              </p>
            </div>

            <hr class="my-2" />

            <!-- Footer Actions -->
            <div class="d-flex justify-content-between align-items-center">
              <div class="d-flex gap-2">
                <div class="">
                  <i
                    class="fa-solid fa-phone display-icons"
                    style="
                      color: var(--greanColor);
                      background-color: var(--greanBbColor);
                    "
                  ></i>
                </div>
                <div class="">
                  <i
                    class="fa-solid fa-envelope display-icons"
                    style="color: var(--icons-color); background: #ede9fe"
                  ></i>
                </div>
              </div>
              <div class="d-flex gap-3">
                <i onClick="checkFav(${i})"
                  class="fa-${contactList[i].favCheck ? 'solid' : 'regular'} fa-star secondary-color react"
                  style="font-size: 14px; cursor: pointer; color: ${contactList[i].favCheck ? 'var(--bg-orange-color)' : 'var(--grey-color)'}"
                ></i> 
                <i onClick="checkEme(${i})"
                  class="fa-${contactList[i].emeCheck ? 'solid' : 'regular'} fa-heart secondary-color react"
                  style="font-size: 14px; cursor: pointer 
                 ; color : ${contactList[i].emeCheck ? 'var(--bg-pink-color)' : 'var(--grey-color)'}"
                  
                ></i>
                <i onClick="setDataInInputs(${i})"
                  class="fa-solid fa-pen secondary-color react"
                  style="font-size: 14px; cursor: pointer"
                ></i>
                <i onClick = "deleteContact(${i})"
                  class="fa-solid fa-trash secondary-color react"
                  style="font-size: 14px; cursor: pointer"
                ></i>
              </div>
            </div>
          </div>
        </div>                  
        `
    }
    console.log(contactList)
    
     document.getElementById("rowData").innerHTML= catrona;
     updateCount() ;
}

displayContact()

// Delete Function 
function deleteContact(index){

  // sweet delete function
Swal.fire({
  title: "Are you sure?",
  text: `"Are you sure you want to delete ${contactList[index].name}? This action cannot be undone."`,
  icon: "warning",
  showCancelButton: true,
  confirmButtonColor:"#7066E0" ,
  cancelButtonColor: "#636C74",
  confirmButtonText: "Yes, delete it!"
}).then((result) => {
  if (result.isConfirmed) 
    {
  contactList.splice(index , 1);
   localStorage.setItem( "contacts" , JSON.stringify(contactList) );
   displayContact();
   console.log(contactList);
   updateCount() ;
   displayFav();
   displayEme();
    }
      
    Swal.fire({
    title: "Deleted!",
    text: "Your Contact has been deleted.",
    icon: "success"
  });
});

   

}


// upload data to edit
var updatedIndex = null;
var isEditMode = false;

function setDataInInputs (index){
   updatedIndex = index;
   isEditMode = true;
     contactNameInput.value = contactList[index].name,
    contactNumberInput.value =contactList[index].number ,
     contactEmailInput.value =contactList[index].email,
    contactAdressInput.value =contactList[index].address,
     contactNoteInput.value =contactList[index].note ,
    contactGroupInput.value =contactList[index].group ,
    contactFavCheckInput.checked = contactList[index].favCheck,
    contactEmeCheckInput.checked = contactList[index].emeCheck

    // Open the modal popup
    new bootstrap.Modal(modalPopup).show();
   
}


// Update Function 
function updateContactInfo(updatedIndex){
  contactList[updatedIndex].name    =  contactNameInput.value  ,
  contactList[updatedIndex].number   = contactNumberInput.value,
  contactList[updatedIndex].email     =   contactEmailInput.value,
  contactList[updatedIndex].image       = contactImgInput.value ,
  contactList[updatedIndex].address    = contactAdressInput.value,
  contactList[updatedIndex].note    = contactNoteInput.value,
  contactList[updatedIndex].group   = contactGroupInput.value,
  contactList[updatedIndex].favCheck  = contactFavCheckInput.checked,
  contactList[updatedIndex].emeCheck = contactEmeCheckInput.checked 

  localStorage.setItem( "contacts" , JSON.stringify(contactList) );
   displayContact();
   updateCount() ;
}

// Fav Checked - Toggle favorite status
function checkFav(index){
  contactList[index].favCheck = !contactList[index].favCheck;
  localStorage.setItem("contacts", JSON.stringify(contactList));
  displayContact();
   displayFav();
  updateCount();
}

function checkEme(index){
    contactList[index].emeCheck = !contactList[index].emeCheck;
    localStorage.setItem("contacts", JSON.stringify(contactList));
displayContact();
 displayEme();

  updateCount();
}


// display sections info
function displayFav(){
  favList = contactList.filter(function(contact)
{
return contact.favCheck === true;
});
var cartona = "";
for (var i=0 ; i<favList.length ; i++)
{
cartona += `

<div class="d-flex justify-content-between align-items-center p-3 m-3 sections-content rounded-3" >
                  <div class="icons">
                    <i
                      class="fa-solid fa-phone display-icons"
                      style="
                        color: var(--greanColor);
                        background-color: var(--greanBbColor);
                      "
                    ></i>
                  </div>
                  <div>
                    <p id="ContactName" class="text-base p-0 m-0">${favList[i].name}</p>
                    <p id="ContactNumber " class="text-sm p-0 m-0">${favList[i].number}</p>
                  </div>
                </div>
`

}

   document.getElementById("collapseOne").innerHTML = cartona

  console.log(favList);
  

}
 displayFav();

 function displayEme(){
  emeList = contactList.filter(function(contact)
{
return contact.emeCheck === true;
});
var cartona = "";
for (var i=0 ; i<emeList.length ; i++)
{
cartona += `

<div class="d-flex justify-content-between align-items-center p-3 m-3 sections-content rounded-3" >
                  <div class="icons">
                    <i
                      class="fa-solid fa-phone display-icons"
                      style="
                        color: var(--greanColor);
                        background-color: var(--greanBbColor);
                      "
                    ></i>
                  </div>
                  <div>
                    <p id="ContactName" class="text-base p-0 m-0">${emeList[i].name}</p>
                    <p id="ContactNumber " class="text-sm p-0 m-0">${emeList[i].number}</p>
                  </div>
                </div>
`

}

   document.getElementById("collapseTwo").innerHTML = cartona;

  

}
 displayEme();

 // Validation Part 
function phoneNumberInputValidation(){
  var regex = /^01[1-5][0-9]{8}$/;
  var feedbackElement = document.getElementById("validationServer05Feedback");
  
  if (regex.test(contactNumberInput.value)){
    contactNumberInput.classList.remove("is-invalid");
    contactNumberInput.classList.add("is-valid");
    feedbackElement.textContent = "Valid Egyptian Phone Number";
    feedbackElement.classList.remove("invalid-feedback");
    feedbackElement.classList.add("valid-feedback");
  }
  else {
    contactNumberInput.classList.remove("is-valid");
    contactNumberInput.classList.add("is-invalid");
    feedbackElement.textContent = "Enter Egyptian Phone Number";
    feedbackElement.classList.remove("valid-feedback");
    feedbackElement.classList.add("invalid-feedback");
  }
}

// Search fUNCTION 

/*
STEPS 
1 - store value of input 

*/
function searchFunc(searchInput){
 var searchPram = searchInput.value ;
 catrona = [];
 filterdList = []
 for(var i = 0 ; i<contactList.length ; i++){
  if(contactList[i].name.toLowerCase().includes(searchPram.toLowerCase()) )
  {

   catrona += ` 
       
        <div class="col-lg-4">
          <div class="contact-card bg-white rounded-3 my-shadow p-3 mb-3">
            <!-- Header -->

            <div class="d-flex align-items-center gap-3 mb-2">
              <div
                class="contact-avatar rounded-2 d-flex align-items-center justify-content-center fw-bold text-white"
                style="
                  width: 45px;
                  height: 45px;
                  background: var(--icons-color);
                  font-size: 18px;
                "
              >
                ${contactList[i].name[0]}
              </div>
              <div>
                <p class="fw-bold mb-0 py-2"> ${contactList[i].name}</p>
                <p class="mb-0 text-sm secondary-color">
                  <i
                    class="fa-solid fa-phone"
                    style="color: var(--bg-blue-color); font-size: 11px"
                  ></i>
                  ${contactList[i].number}
                </p>
              </div>
            </div>

            <!-- Details -->
            <div class="d-flex flex-column gap-1 mb-3">
              <p class="mb-0 text-sm py-2">
                <i
                  class="fa-solid fa-envelope"
                  style="color: var(--icons-color); font-size: 11px"
                ></i>
                ${contactList[i].email}
              </p>
              <p class="mb-0 text-sm">
                <i
                  class="fa-solid fa-location-dot"
                  style="color: var(--greanColor); font-size: 11px"
                ></i>
                ${contactList[i].address}
              </p>
               <p class="mb-0 text-sm">
                <i
                  class="fa-solid fa-note-sticky"
                  style="color: var(--bg-blue-color); font-size: 11px"
                ></i>
                ${contactList[i].note}
              </p>
            </div>

            <hr class="my-2" />

            <!-- Footer Actions -->
            <div class="d-flex justify-content-between align-items-center">
              <div class="d-flex gap-2">
                <div class="">
                  <i
                    class="fa-solid fa-phone display-icons"
                    style="
                      color: var(--greanColor);
                      background-color: var(--greanBbColor);
                    "
                  ></i>
                </div>
                <div class="">
                  <i
                    class="fa-solid fa-envelope display-icons"
                    style="color: var(--icons-color); background: #ede9fe"
                  ></i>
                </div>
              </div>
              <div class="d-flex gap-3">
                <i onClick="checkFav(${i})"
                  class="fa-${contactList[i].favCheck ? 'solid' : 'regular'} fa-star secondary-color react"
                  style="font-size: 14px; cursor: pointer; color: ${contactList[i].favCheck ? 'var(--bg-orange-color)' : 'var(--grey-color)'}"
                ></i> 
                <i onClick="checkEme(${i})"
                  class="fa-${contactList[i].emeCheck ? 'solid' : 'regular'} fa-heart secondary-color react"
                  style="font-size: 14px; cursor: pointer 
                 ; color : ${contactList[i].emeCheck ? 'var(--bg-pink-color)' : 'var(--grey-color)'}"
                  
                ></i>
                <i onClick="setDataInInputs(${i})"
                  class="fa-solid fa-pen secondary-color react"
                  style="font-size: 14px; cursor: pointer"
                ></i>
                <i onClick = "deleteContact(${i})"
                  class="fa-solid fa-trash secondary-color react"
                  style="font-size: 14px; cursor: pointer"
                ></i>
              </div>
            </div>
          </div>
        </div>                  
        `
    
     filterdList.push(contactList[i])
          document.getElementById("rowData").innerHTML= catrona;

  }
   console.log(filterdList)

 }
}
