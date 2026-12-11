// Máscara de telefone do formulário de inscrição (modal da seção SEJA ATLETA).
// A função recebe o valor digitado e deve devolver o valor no formato (XX) XXXXX-XXXX.
function mascaraTelefone(valor) {
    // Remove tudo que não for dígito e limita a 11 números
    valor = valor.replace(/\D/g, "").slice(0, 11);

    if (valor.length > 6) {
        // Formato completo: (XX) XXXXX-XXXX
        return valor.replace(/^(\d{2})(\d{5})(\d{0,4}).*/, "($1) $2-$3");
    } else if (valor.length > 2) {
        // Apenas DDD e início do número: (XX) XXXXX
        return valor.replace(/^(\d{2})(\d{0,5})/, "($1) $2");
    } else if (valor.length > 0) {
        // Apenas digitando o DDD: (XX
        return valor.replace(/^(\d*)/, "($1");
    }

    return valor;
}

// Máscara de e-mail do formulário de inscrição (modal da seção SEJA ATLETA).
// A função recebe o valor digitado e deve devolver o valor em um formato de e-mail válido.
function mascaraEmail(valor) {
    // Remove espaços em branco e converte para letras minúsculas
    valor = valor.replace(/\s+/g, "").toLowerCase();

    // Mantém apenas caracteres permitidos em e-mails padrão
    valor = valor.replace(/[^a-z0-9@._-]/g, "");

    // Evita múltiplos "@" (mantém apenas o primeiro digitado)
    const partes = valor.split("@");
    if (partes.length > 2) {
        valor = partes[0] + "@" + partes.slice(1).join("");
    }

    return valor;
}

// Faça os campos "telefone" (#telefone-atleta) e "e-mail" (#email-atleta) usarem
// as máscaras enquanto o usuário digita.
document.addEventListener("DOMContentLoaded", () => {
    const campoTelefone = document.getElementById("telefone-atleta");
    const campoEmail = document.getElementById("email-atleta");

    if (campoTelefone) {
        campoTelefone.addEventListener("input", (evento) => {
            evento.target.value = mascaraTelefone(evento.target.value);
        });
    }

    if (campoEmail) {
        campoEmail.addEventListener("input", (evento) => {
            evento.target.value = mascaraEmail(evento.target.value);
        });
    }
});

// Validação do formulário de inscrição: chamada ao clicar no botão ENVIAR.
// Se algum campo estiver vazio, mostre a mensagem de erro da div oculta
// (#erro-inscricao), que fica logo abaixo do botão enviar.
function validarInscricao() {
    const divErro = document.getElementById("erro-inscricao");
    
    // Seleciona todos os inputs, selects e textareas dentro do mesmo formulário da div de erro
    const formulario = divErro ? divErro.closest("form") : document;
    const campos = formulario.querySelectorAll("input, select, textarea");

    let temCampoVazio = false;

    campos.forEach((campo) => {
        // Ignora botões (como input type="submit" ou "button")
        if (campo.type !== "submit" && campo.type !== "button") {
            if (campo.value.trim() === "") {
                temCampoVazio = true;
            }
        }
    });

    if (temCampoVazio) {
        if (divErro) {
            divErro.style.display = "block"; // Exibe a div oculta
        }
        return false; // Impede o envio do formulário caso esteja ligado a um onsubmit
    }

    // Se tudo estiver preenchido, oculta o erro e permite continuar
    if (divErro) {
        divErro.style.display = "none";
    }
    return true;
}
