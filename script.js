<script>

document.addEventListener("DOMContentLoaded", function(){
    loadSavedData();
});

function saveData(key, data){
    localStorage.setItem(key, JSON.stringify(data));
}

function getData(key){
    return JSON.parse(localStorage.getItem(key));
}

function showResult(html){
    document.getElementById("output").innerHTML = `
        <div class="result-box">
            ${html}
        </div>
    `;
}

</script>