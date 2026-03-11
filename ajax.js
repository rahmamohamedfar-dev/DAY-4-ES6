var data = {}

var xhr = new XMLHttpRequest()
xhr.onreadystatechange = function() {
    if (xhr.readyState == 4) {
        if (xhr.status >= 200 && xhr.status < 300) {
            data = JSON.parse(xhr.responseText)
            Brands()
        }
    }
}
xhr.open('GET', 'rockbands.json')
xhr.send()

function Brands() {
    var brandSelect = document.getElementById('brandSelect')
    
    for (var brand in data) {
        var option = document.createElement('option')
        option.value = brand
        option.innerHTML = brand
        brandSelect.appendChild(option)
    }
}

function Artists() {
    var brandSelect = document.getElementById('brandSelect')
    var artistSelect = document.getElementById('artistSelect')

    artistSelect.innerHTML = '<option value="">Please select</option>'

    var selectedBrand = brandSelect.value
    if (selectedBrand == '') return

    var artists = data[selectedBrand]
    for (var i = 0; i < artists.length; i++) {
        var option = document.createElement('option')
        option.value = artists[i].value
        option.innerHTML = artists[i].name
        artistSelect.appendChild(option)
    }
}

function openLink() {
    var artistSelect = document.getElementById('artistSelect')
    var link = artistSelect.value
    if (link != '') {
        window.open(link)
    }
}