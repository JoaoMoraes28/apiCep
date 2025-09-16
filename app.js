'use strict'

const cep = document.getElementById('cep')
const endereco = document.getElementById('endereco')
const numero = document.getElementById('numero')
const bairro = document.getElementById('bairro')
const cidade = document.getElementById('cidade')
const estado = document.getElementById('estado')

async function pesquisarCep(dados) {
    let url = `https://cdn.apicep.com/file/apicep/${dados}.json`
    let response = await fetch(url)
    let infoCep = await response.json()
    return infoCep
}

async function preencherCampos() {
    let infoCep = await pesquisarCep(event.target.value)
    console.log(infoCep)
    endereco.value = infoCep.address
    bairro.value = infoCep.district
    cidade.value = infoCep.city
    estado.value = infoCep.state
}

cep.addEventListener('focusout', preencherCampos)