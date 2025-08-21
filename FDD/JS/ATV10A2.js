var diaNumero = prompt("Escreva um número de um dia da semana")
    switch (diaNumero) {
        case "1":
            document.write ("Domingo")
            break;
        case "2":
            document.write ("Segunda-Feira")
            break;
        case "3":
            document.write ("Terça-Feira")
            break;
        case "4":
            document.write ("Quarta-Feira")
            break;
        case "5":
            document.write ("Quinta-Feira")
            break;
        case "6":
            document.write ("Sexta-Feira")
            break;
        case "7":
            document.write ("Sábado")
            break;
        default:
            document.write ("Não é um dia da semana");
    }