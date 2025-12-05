const formatDoc = (cmd, value=false) => {
 if(value){
  document.execCommand(cmd, false, value);
 }
  else{
   document.execCommand(cmd);
  }
};

const handleAddLink = () => {
    const url = prompt("Enter the link URL");
    formatDoc("createLink", url);
};


// for making content editable div not editable for links
let content = document.getElementById("content");
content.addEventListener('mouseenter', () => {
    let anchors=content.querySelectorAll('a');
    

    anchors.forEach((anchor) => {
     anchor.addEventListener("mouseenter", (e) => {
        anchor.setAttribute("target", "_blank");
        content.setAttribute("contenteditable", "false");
     });
     anchor.addEventListener("mouseleave", (e) => {
        content.setAttribute("contenteditable", "true");
     });

    });
});


function addFile() {
  // create hidden file input
  const input = document.createElement("input");
  input.type = "file";
  input.accept = ".pdf,.png,.jpg,.jpeg,.gif,.mp3,.wav,.mp4,.avi,.doc,.docx"; // allowed types
  input.onchange = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const editor = document.getElementById("content");

    if (file.type.startsWith("image/")) {
      // Insert image
      const reader = new FileReader();
      reader.onload = function(e) {
        editor.innerHTML += `<img src="${e.target.result}" style="max-width:200px;"/>`;
      };
      reader.readAsDataURL(file);

    } else if (file.type === "application/pdf") {
      // Insert PDF link
      const url = URL.createObjectURL(file);
      editor.innerHTML += `<a href="${url}" target="_blank">📄 ${file.name}</a>`;

    } else if (file.type.startsWith("audio/")) {
      // Insert audio
      const url = URL.createObjectURL(file);
      editor.innerHTML += `<audio controls src="${url}"></audio>`;

    } else if (file.type.startsWith("video/")) {
      // Insert video
      const url = URL.createObjectURL(file);
      editor.innerHTML += `<video controls width="250"><source src="${url}"></video>`;

    } else {
      // Other files → insert as download link
      const url = URL.createObjectURL(file);
      editor.innerHTML += `<a href="${url}" download="${file.name}">📂 ${file.name}</a>`;
    }
  };

  // trigger file picker
  input.click();
}

let filename = document.getElementById("filename");

const handleFileExport = (value) => {
 if(value === "new"){
  content.innerHTML = "";
  filename.value = "File Name";
 }

 if(value === "pdf"){
  html2pdf(content).save(filename.value + ".pdf");
 }

 if(value === "txt"){
  const text = content.innerText;
  const blob = new Blob([text], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename.value + ".txt";
  a.click();
  URL.revokeObjectURL(url);
 }
};


// for priniting

function printContent() {
    let content = document.getElementById("content").innerHTML;
    let printWindow = window.open("", "", "height=600,width=800");
    printWindow.document.write("<html><head><title>Print</title></head><body>");
    printWindow.document.write(content);
    printWindow.document.write("</body></html>");
    printWindow.document.close();
    printWindow.print();
}


//code block

let active = false;
let showcode = document.querySelector("#show-code");

showcode.addEventListener("click", () => {
    active = !active;
    showcode.dataset.active = active;
    if(active){
        let code = content.innerHTML;
        content.textContent = code;
        content.setAttribute("contenteditable", "false");
    }else{
        content.innerHTML = code;
        content.setAttribute("contenteditable", "true");
    }
});
