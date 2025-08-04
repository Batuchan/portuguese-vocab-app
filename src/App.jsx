import React, { useState, useEffect, useCallback } from 'react';
import { Play, RotateCcw, BookOpen, Brain, BarChart3, Settings, Sun, Moon, ChevronRight, Check, X, Star, ArrowLeft, ArrowRight, Shuffle, Target } from 'lucide-react';

// Comprehensive vocabulary data for European Portuguese
const vocabularyData = {
  basics: {
    name: "Básicos",
    color: "bg-blue-500",
    words: [
      { pt: "olá", en: "hello", sentence: "Olá, como está?", audio: "ola" },
      { pt: "obrigado", en: "thank you (m)", sentence: "Obrigado pela ajuda.", audio: "obrigado" },
      { pt: "obrigada", en: "thank you (f)", sentence: "Obrigada pelo presente.", audio: "obrigada" },
      { pt: "por favor", en: "please", sentence: "Pode ajudar-me, por favor?", audio: "por-favor" },
      { pt: "desculpe", en: "excuse me/sorry", sentence: "Desculpe, onde fica a estação?", audio: "desculpe" },
      { pt: "sim", en: "yes", sentence: "Sim, eu concordo.", audio: "sim" },
      { pt: "não", en: "no", sentence: "Não, não posso ir.", audio: "nao" },
      { pt: "bom dia", en: "good morning", sentence: "Bom dia! Como dormiu?", audio: "bom-dia" },
      { pt: "boa tarde", en: "good afternoon", sentence: "Boa tarde, tudo bem?", audio: "boa-tarde" },
      { pt: "boa noite", en: "good evening/night", sentence: "Boa noite, durma bem.", audio: "boa-noite" },
      { pt: "até logo", en: "see you later", sentence: "Até logo, até amanhã!", audio: "ate-logo" },
      { pt: "tchau", en: "bye", sentence: "Tchau, foi bom ver-te!", audio: "tchau" },
      { pt: "como está?", en: "how are you?", sentence: "Como está hoje?", audio: "como-esta" },
      { pt: "muito bem", en: "very well", sentence: "Estou muito bem, obrigado.", audio: "muito-bem" },
      { pt: "e você?", en: "and you?", sentence: "Eu estou bem, e você?", audio: "e-voce" },
      { pt: "com licença", en: "excuse me", sentence: "Com licença, posso passar?", audio: "com-licenca" },
      { pt: "de nada", en: "you're welcome", sentence: "De nada, foi um prazer ajudar.", audio: "de-nada" },
      { pt: "fala inglês?", en: "do you speak English?", sentence: "Desculpe, fala inglês?", audio: "fala-ingles" },
      { pt: "não percebo", en: "I don't understand", sentence: "Desculpe, não percebo.", audio: "nao-percebo" },
      { pt: "pode repetir?", en: "can you repeat?", sentence: "Pode repetir, por favor?", audio: "pode-repetir" },
      { pt: "mais devagar", en: "slower", sentence: "Pode falar mais devagar?", audio: "mais-devagar" },
      { pt: "quanto custa?", en: "how much does it cost?", sentence: "Quanto custa este livro?", audio: "quanto-custa" },
      { pt: "onde fica?", en: "where is?", sentence: "Onde fica o banco?", audio: "onde-fica" },
      { pt: "que horas são?", en: "what time is it?", sentence: "Desculpe, que horas são?", audio: "que-horas-sao" },
      { pt: "qual é o seu nome?", en: "what's your name?", sentence: "Qual é o seu nome?", audio: "qual-seu-nome" },
      { pt: "o meu nome é", en: "my name is", sentence: "O meu nome é João.", audio: "meu-nome-e" },
      { pt: "prazer em conhecê-lo", en: "nice to meet you", sentence: "Prazer em conhecê-lo!", audio: "prazer-conhece-lo" },
      { pt: "tenho fome", en: "I'm hungry", sentence: "Tenho muita fome.", audio: "tenho-fome" },
      { pt: "tenho sede", en: "I'm thirsty", sentence: "Tenho sede, preciso de água.", audio: "tenho-sede" },
      { pt: "estou cansado", en: "I'm tired", sentence: "Estou muito cansado hoje.", audio: "estou-cansado" },
      { pt: "preciso de ajuda", en: "I need help", sentence: "Preciso de ajuda com isto.", audio: "preciso-ajuda" },
      { pt: "não há problema", en: "no problem", sentence: "Não há problema, posso esperar.", audio: "nao-ha-problema" },
      { pt: "está bem", en: "it's okay/alright", sentence: "Está bem, compreendo.", audio: "esta-bem" },
      { pt: "talvez", en: "maybe", sentence: "Talvez vá ao cinema hoje.", audio: "talvez" },
      { pt: "certamente", en: "certainly", sentence: "Certamente posso ajudar.", audio: "certamente" },
      { pt: "claro", en: "of course", sentence: "Claro que sim!", audio: "claro" },
      { pt: "sem dúvida", en: "without doubt", sentence: "Sem dúvida é a melhor opção.", audio: "sem-duvida" },
      { pt: "exactamente", en: "exactly", sentence: "Exactamente o que pensava!", audio: "exactamente" },
      { pt: "mais ou menos", en: "more or less", sentence: "Está mais ou menos correcto.", audio: "mais-ou-menos" },
      { pt: "depende", en: "it depends", sentence: "Depende das circunstâncias.", audio: "depende" }
    ]
  },
  food: {
    name: "Comida",
    color: "bg-green-500",
    words: [
      { pt: "água", en: "water", sentence: "Preciso de um copo de água.", audio: "agua" },
      { pt: "pão", en: "bread", sentence: "O pão está muito fresco.", audio: "pao" },
      { pt: "leite", en: "milk", sentence: "Bebo leite ao pequeno-almoço.", audio: "leite" },
      { pt: "café", en: "coffee", sentence: "Gostaria de um café, por favor.", audio: "cafe" },
      { pt: "chá", en: "tea", sentence: "Prefiro chá em vez de café.", audio: "cha" },
      { pt: "açúcar", en: "sugar", sentence: "Pode pôr açúcar no café?", audio: "acucar" },
      { pt: "sal", en: "salt", sentence: "Esta sopa precisa de mais sal.", audio: "sal" },
      { pt: "pimenta", en: "pepper", sentence: "Gosta de pimenta na salada?", audio: "pimenta" },
      { pt: "manteiga", en: "butter", sentence: "Ponha manteiga na torrada.", audio: "manteiga" },
      { pt: "queijo", en: "cheese", sentence: "Este queijo é delicioso.", audio: "queijo" },
      { pt: "ovos", en: "eggs", sentence: "Quero ovos estrelados.", audio: "ovos" },
      { pt: "carne", en: "meat", sentence: "Não como carne vermelha.", audio: "carne" },
      { pt: "peixe", en: "fish", sentence: "O peixe está muito fresco.", audio: "peixe" },
      { pt: "frango", en: "chicken", sentence: "Vamos comer frango assado.", audio: "frango" },
      { pt: "porco", en: "pork", sentence: "O porco está bem temperado.", audio: "porco" },
      { pt: "vaca", en: "beef", sentence: "A carne de vaca está tenra.", audio: "vaca" },
      { pt: "arroz", en: "rice", sentence: "O arroz está bem cozido.", audio: "arroz" },
      { pt: "massa", en: "pasta", sentence: "A massa italiana é óptima.", audio: "massa" },
      { pt: "batata", en: "potato", sentence: "As batatas estão assadas.", audio: "batata" },
      { pt: "salada", en: "salad", sentence: "Quero uma salada mista.", audio: "salada" },
      { pt: "sopa", en: "soup", sentence: "A sopa está muito quente.", audio: "sopa" },
      { pt: "maçã", en: "apple", sentence: "Esta maçã está muito doce.", audio: "maca" },
      { pt: "banana", en: "banana", sentence: "As bananas estão maduras.", audio: "banana" },
      { pt: "laranja", en: "orange", sentence: "Sumo de laranja natural.", audio: "laranja" },
      { pt: "uva", en: "grape", sentence: "As uvas estão deliciosas.", audio: "uva" },
      { pt: "morango", en: "strawberry", sentence: "Os morangos estão doces.", audio: "morango" },
      { pt: "tomate", en: "tomato", sentence: "O tomate está bem maduro.", audio: "tomate" },
      { pt: "cebola", en: "onion", sentence: "A cebola faz-me chorar.", audio: "cebola" },
      { pt: "alho", en: "garlic", sentence: "O alho dá sabor à comida.", audio: "alho" },
      { pt: "cenoura", en: "carrot", sentence: "As cenouras são boas para a vista.", audio: "cenoura" },
      { pt: "vinho", en: "wine", sentence: "Este vinho é português.", audio: "vinho" },
      { pt: "cerveja", en: "beer", sentence: "Uma cerveja bem fresca.", audio: "cerveja" },
      { pt: "sumo", en: "juice", sentence: "Quero sumo de maçã.", audio: "sumo" },
      { pt: "sobremesa", en: "dessert", sentence: "Que sobremesa têm?", audio: "sobremesa" },
      { pt: "bolo", en: "cake", sentence: "O bolo de chocolate está óptimo.", audio: "bolo" },
      { pt: "gelado", en: "ice cream", sentence: "Quero gelado de baunilha.", audio: "gelado" },
      { pt: "chocolate", en: "chocolate", sentence: "Adoro chocolate negro.", audio: "chocolate" },
      { pt: "pequeno-almoço", en: "breakfast", sentence: "O pequeno-almoço está servido.", audio: "pequeno-almoco" },
      { pt: "almoço", en: "lunch", sentence: "Vamos almoçar juntos?", audio: "almoco" },
      { pt: "jantar", en: "dinner", sentence: "O jantar está pronto.", audio: "jantar" },
      { pt: "lanche", en: "snack", sentence: "Preciso de um lanche.", audio: "lanche" },
      { pt: "restaurante", en: "restaurant", sentence: "Conheço um bom restaurante.", audio: "restaurante" },
      { pt: "menu", en: "menu", sentence: "Pode trazer o menu?", audio: "menu" },
      { pt: "conta", en: "bill", sentence: "A conta, por favor.", audio: "conta" },
      { pt: "gorjeta", en: "tip", sentence: "Vou deixar uma gorjeta.", audio: "gorjeta" },
      { pt: "cozinha", en: "kitchen", sentence: "A cozinha está limpa.", audio: "cozinha" },
      { pt: "fogão", en: "stove", sentence: "O fogão está ligado.", audio: "fogao" },
      { pt: "frigorífico", en: "refrigerator", sentence: "Ponha o leite no frigorífico.", audio: "frigorifico" },
      { pt: "forno", en: "oven", sentence: "O bolo está no forno.", audio: "forno" },
      { pt: "prato", en: "plate/dish", sentence: "Este prato está delicioso.", audio: "prato" },
      { pt: "copo", en: "glass", sentence: "Quero um copo de água.", audio: "copo" }
    ]
  },
  travel: {
    name: "Viagem",
    color: "bg-purple-500",
    words: [
      { pt: "aeroporto", en: "airport", sentence: "O aeroporto fica longe.", audio: "aeroporto" },
      { pt: "avião", en: "airplane", sentence: "O avião está atrasado.", audio: "aviao" },
      { pt: "comboio", en: "train", sentence: "O comboio parte às 9h.", audio: "comboio" },
      { pt: "autocarro", en: "bus", sentence: "O autocarro está cheio.", audio: "autocarro" },
      { pt: "táxi", en: "taxi", sentence: "Vou chamar um táxi.", audio: "taxi" },
      { pt: "carro", en: "car", sentence: "O meu carro está avariado.", audio: "carro" },
      { pt: "bicicleta", en: "bicycle", sentence: "Ando de bicicleta todos os dias.", audio: "bicicleta" },
      { pt: "metro", en: "subway", sentence: "O metro é rápido.", audio: "metro" },
      { pt: "estação", en: "station", sentence: "A estação fica ali.", audio: "estacao" },
      { pt: "bilhete", en: "ticket", sentence: "Preciso de comprar um bilhete.", audio: "bilhete" },
      { pt: "passaporte", en: "passport", sentence: "Onde está o meu passaporte?", audio: "passaporte" },
      { pt: "visto", en: "visa", sentence: "Preciso de visto para entrar?", audio: "visto" },
      { pt: "bagagem", en: "luggage", sentence: "A minha bagagem está perdida.", audio: "bagagem" },
      { pt: "mala", en: "suitcase", sentence: "A mala está muito pesada.", audio: "mala" },
      { pt: "hotel", en: "hotel", sentence: "O hotel é confortável.", audio: "hotel" },
      { pt: "quarto", en: "room", sentence: "O quarto tem vista para o mar.", audio: "quarto" },
      { pt: "reserva", en: "reservation", sentence: "Tenho uma reserva em nome de Silva.", audio: "reserva" },
      { pt: "recepção", en: "reception", sentence: "A recepção fica no rés-do-chão.", audio: "recepcao" },
      { pt: "chave", en: "key", sentence: "Perdi a chave do quarto.", audio: "chave" },
      { pt: "elevador", en: "elevator", sentence: "O elevador está avariado.", audio: "elevador" },
      { pt: "escadas", en: "stairs", sentence: "Vamos pelas escadas.", audio: "escadas" },
      { pt: "mapa", en: "map", sentence: "Preciso de um mapa da cidade.", audio: "mapa" },
      { pt: "direcções", en: "directions", sentence: "Pode dar-me direcções?", audio: "direccoes" },
      { pt: "norte", en: "north", sentence: "Vá para norte.", audio: "norte" },
      { pt: "sul", en: "south", sentence: "O museu fica a sul.", audio: "sul" },
      { pt: "este", en: "east", sentence: "O sol nasce a este.", audio: "este" },
      { pt: "oeste", en: "west", sentence: "A praia fica a oeste.", audio: "oeste" },
      { pt: "esquerda", en: "left", sentence: "Vire à esquerda.", audio: "esquerda" },
      { pt: "direita", en: "right", sentence: "A farmácia fica à direita.", audio: "direita" },
      { pt: "em frente", en: "straight ahead", sentence: "Siga sempre em frente.", audio: "em-frente" },
      { pt: "perto", en: "near", sentence: "Fica perto da estação.", audio: "perto" },
      { pt: "longe", en: "far", sentence: "É muito longe daqui?", audio: "longe" },
      { pt: "praia", en: "beach", sentence: "A praia está linda hoje.", audio: "praia" },
      { pt: "montanha", en: "mountain", sentence: "A montanha é muito alta.", audio: "montanha" },
      { pt: "rio", en: "river", sentence: "O rio passa pela cidade.", audio: "rio" },
      { pt: "lago", en: "lake", sentence: "O lago é muito tranquilo.", audio: "lago" },
      { pt: "cidade", en: "city", sentence: "Lisboa é uma cidade bonita.", audio: "cidade" },
      { pt: "vila", en: "town", sentence: "É uma vila pequena.", audio: "vila" },
      { pt: "aldeia", en: "village", sentence: "A aldeia é muito sossegada.", audio: "aldeia" },
      { pt: "país", en: "country", sentence: "Portugal é um país lindo.", audio: "pais" },
      { pt: "turista", en: "tourist", sentence: "Sou turista em Lisboa.", audio: "turista" },
      { pt: "guia", en: "guide", sentence: "O guia conhece bem a cidade.", audio: "guia" },
      { pt: "museu", en: "museum", sentence: "O museu fecha às 18h.", audio: "museu" },
      { pt: "castelo", en: "castle", sentence: "O castelo é muito antigo.", audio: "castelo" },
      { pt: "igreja", en: "church", sentence: "A igreja é do século XV.", audio: "igreja" },
      { pt: "praça", en: "square", sentence: "A praça é o centro da cidade.", audio: "praca" },
      { pt: "rua", en: "street", sentence: "Esta rua é muito movimentada.", audio: "rua" },
      { pt: "avenida", en: "avenue", sentence: "A avenida é muito larga.", audio: "avenida" },
      { pt: "ponte", en: "bridge", sentence: "A ponte sobre o rio é bonita.", audio: "ponte" },
      { pt: "parque", en: "park", sentence: "O parque é ideal para passear.", audio: "parque" },
      { pt: "jardim", en: "garden", sentence: "O jardim tem flores lindas.", audio: "jardim" }
    ]
  },
  emotions: {
    name: "Emoções",
    color: "bg-red-500",
    words: [
      { pt: "feliz", en: "happy", sentence: "Estou muito feliz hoje.", audio: "feliz" },
      { pt: "triste", en: "sad", sentence: "Porque estás triste?", audio: "triste" },
      { pt: "zangado", en: "angry", sentence: "Ele está zangado comigo.", audio: "zangado" },
      { pt: "nervoso", en: "nervous", sentence: "Estou nervoso com o exame.", audio: "nervoso" },
      { pt: "calmo", en: "calm", sentence: "Mantém-te calmo.", audio: "calmo" },
      { pt: "preocupado", en: "worried", sentence: "Estou preocupado contigo.", audio: "preocupado" },
      { pt: "ansioso", en: "anxious", sentence: "Sinto-me ansioso.", audio: "ansioso" },
      { pt: "relaxado", en: "relaxed", sentence: "Estou muito relaxado.", audio: "relaxado" },
      { pt: "confuso", en: "confused", sentence: "Estou confuso com isto.", audio: "confuso" },
      { pt: "surpreso", en: "surprised", sentence: "Fiquei muito surpreso.", audio: "surpreso" },
      { pt: "assustado", en: "scared", sentence: "A criança está assustada.", audio: "assustado" },
      { pt: "corajoso", en: "brave", sentence: "És muito corajoso.", audio: "corajoso" },
      { pt: "tímido", en: "shy", sentence: "Ele é muito tímido.", audio: "timido" },
      { pt: "confiante", en: "confident", sentence: "Sinto-me confiante.", audio: "confiante" },
      { pt: "orgulhoso", en: "proud", sentence: "Estou orgulhoso de ti.", audio: "orgulhoso" },
      { pt: "envergonhado", en: "ashamed", sentence: "Estou envergonhado.", audio: "envergonhado" },
      { pt: "culpado", en: "guilty", sentence: "Sinto-me culpado.", audio: "culpado" },
      { pt: "inocente", en: "innocent", sentence: "Ele é inocente.", audio: "inocente" },
      { pt: "ciumento", en: "jealous", sentence: "Não sejas ciumento.", audio: "ciumento" },
      { pt: "invejoso", en: "envious", sentence: "Está invejoso do sucesso.", audio: "invejoso" },
      { pt: "grato", en: "grateful", sentence: "Estou muito grato.", audio: "grato" },
      { pt: "desapontado", en: "disappointed", sentence: "Estou desapontado.", audio: "desapontado" },
      { pt: "frustrado", en: "frustrated", sentence: "Sinto-me frustrado.", audio: "frustrado" },
      { pt: "esperançoso", en: "hopeful", sentence: "Estou esperançoso.", audio: "esperancoso" },
      { pt: "desesperado", en: "desperate", sentence: "Está desesperado.", audio: "desesperado" },
      { pt: "optimista", en: "optimistic", sentence: "Sou uma pessoa optimista.", audio: "optimista" },
      { pt: "pessimista", en: "pessimistic", sentence: "Não sejas pessimista.", audio: "pessimista" },
      { pt: "entusiasmado", en: "enthusiastic", sentence: "Estou entusiasmado com o projecto.", audio: "entusiasmado" },
      { pt: "desmotivado", en: "unmotivated", sentence: "Sinto-me desmotivado.", audio: "desmotivado" },
      { pt: "motivado", en: "motivated", sentence: "Estou muito motivado.", audio: "motivado" },
      { pt: "inspirado", en: "inspired", sentence: "Sinto-me inspirado.", audio: "inspirado" },
      { pt: "desencorajado", en: "discouraged", sentence: "Não fiques desencorajado.", audio: "desencorajado" },
      { pt: "encorajado", en: "encouraged", sentence: "Sinto-me encorajado.", audio: "encorajado" },
      { pt: "solitário", en: "lonely", sentence: "Às vezes sinto-me solitário.", audio: "solitario" },
      { pt: "acompanhado", en: "accompanied", sentence: "Não me sinto sozinho.", audio: "acompanhado" },
      { pt: "amado", en: "loved", sentence: "Sinto-me amado.", audio: "amado" },
      { pt: "rejeitado", en: "rejected", sentence: "Senti-me rejeitado.", audio: "rejeitado" },
      { pt: "aceite", en: "accepted", sentence: "Sinto-me aceite.", audio: "aceite" },
      { pt: "isolado", en: "isolated", sentence: "Ele vive isolado.", audio: "isolado" },
      { pt: "incluído", en: "included", sentence: "Sinto-me incluído.", audio: "incluido" },
      { pt: "respeitado", en: "respected", sentence: "Quero ser respeitado.", audio: "respeitado" },
      { pt: "desrespeitado", en: "disrespected", sentence: "Senti-me desrespeitado.", audio: "desrespeitado" },
      { pt: "compreendido", en: "understood", sentence: "Finalmente sinto-me compreendido.", audio: "compreendido" },
      { pt: "incompreendido", en: "misunderstood", sentence: "Sinto-me incompreendido.", audio: "incompreendido" },
      { pt: "apoiado", en: "supported", sentence: "Sinto-me apoiado pela família.", audio: "apoiado" },
      { pt: "abandonado", en: "abandoned", sentence: "Nunca me senti abandonado.", audio: "abandonado" },
      { pt: "seguro", en: "secure", sentence: "Sinto-me seguro aqui.", audio: "seguro" },
      { pt: "inseguro", en: "insecure", sentence: "Às vezes sinto-me inseguro.", audio: "inseguro" },
      { pt: "livre", en: "free", sentence: "Sinto-me livre.", audio: "livre" },
      { pt: "preso", en: "trapped", sentence: "Sinto-me preso.", audio: "preso" }
    ]
  },
  technology: {
    name: "Tecnologia",
    color: "bg-indigo-500",
    words: [
      { pt: "computador", en: "computer", sentence: "O meu computador está lento.", audio: "computador" },
      { pt: "telemóvel", en: "mobile phone", sentence: "O telemóvel está descarregado.", audio: "telemovel" },
      { pt: "tablet", en: "tablet", sentence: "Uso o tablet para ler.", audio: "tablet" },
      { pt: "internet", en: "internet", sentence: "A internet está em baixo.", audio: "internet" },
      { pt: "wi-fi", en: "wi-fi", sentence: "Qual é a palavra-passe do wi-fi?", audio: "wifi" },
      { pt: "website", en: "website", sentence: "Este website é muito útil.", audio: "website" },
      { pt: "aplicação", en: "application", sentence: "Baixei uma nova aplicação.", audio: "aplicacao" },
      { pt: "programa", en: "program", sentence: "Este programa é fácil de usar.", audio: "programa" },
      { pt: "software", en: "software", sentence: "Preciso de actualizar o software.", audio: "software" },
      { pt: "hardware", en: "hardware", sentence: "O hardware está obsoleto.", audio: "hardware" },
      { pt: "rato", en: "mouse", sentence: "O rato não funciona.", audio: "rato" },
      { pt: "teclado", en: "keyboard", sentence: "O teclado está sujo.", audio: "teclado" },
      { pt: "ecrã", en: "screen", sentence: "O ecrã está partido.", audio: "ecra" },
      { pt: "monitor", en: "monitor", sentence: "Preciso de um monitor maior.", audio: "monitor" },
      { pt: "impressora", en: "printer", sentence: "A impressora não tem tinta.", audio: "impressora" },
      { pt: "scanner", en: "scanner", sentence: "O scanner não liga.", audio: "scanner" },
      { pt: "câmara", en: "camera", sentence: "A câmara tira boas fotos.", audio: "camara" },
      { pt: "microfone", en: "microphone", sentence: "O microfone não funciona.", audio: "microfone" },
      { pt: "altifalantes", en: "speakers", sentence: "Os altifalantes estão muito altos.", audio: "altifalantes" },
      { pt: "auscultadores", en: "headphones", sentence: "Onde estão os meus auscultadores?", audio: "auscultadores" },
      { pt: "cabo", en: "cable", sentence: "Preciso de um cabo USB.", audio: "cabo" },
      { pt: "carregador", en: "charger", sentence: "Esqueci-me do carregador.", audio: "carregador" },
      { pt: "bateria", en: "battery", sentence: "A bateria está fraca.", audio: "bateria" },
      { pt: "memória", en: "memory", sentence: "O computador precisa de mais memória.", audio: "memoria" },
      { pt: "disco", en: "disk", sentence: "O disco rígido está cheio.", audio: "disco" },
      { pt: "ficheiro", en: "file", sentence: "Não consigo abrir este ficheiro.", audio: "ficheiro" },
      { pt: "pasta", en: "folder", sentence: "Criei uma nova pasta.", audio: "pasta" },
      { pt: "documento", en: "document", sentence: "Guardei o documento.", audio: "documento" },
      { pt: "foto", en: "photo", sentence: "Esta foto está desfocada.", audio: "foto" },
      { pt: "vídeo", en: "video", sentence: "O vídeo não carrega.", audio: "video" },
      { pt: "música", en: "music", sentence: "Gosto desta música.", audio: "musica" },
      { pt: "áudio", en: "audio", sentence: "O áudio está baixo.", audio: "audio" },
      { pt: "email", en: "email", sentence: "Recebi um email importante.", audio: "email" },
      { pt: "mensagem", en: "message", sentence: "Enviei-te uma mensagem.", audio: "mensagem" },
      { pt: "chat", en: "chat", sentence: "Vamos falar no chat.", audio: "chat" },
      { pt: "videochamada", en: "video call", sentence: "Temos uma videochamada às 15h.", audio: "videochamada" },
      { pt: "chamada", en: "call", sentence: "Recebi uma chamada perdida.", audio: "chamada" },
      { pt: "notificação", en: "notification", sentence: "Recebi uma notificação.", audio: "notificacao" },
      { pt: "actualização", en: "update", sentence: "Há uma actualização disponível.", audio: "actualizacao" },
      { pt: "download", en: "download", sentence: "O download está quase completo.", audio: "download" },
      { pt: "upload", en: "upload", sentence: "O upload falhou.", audio: "upload" },
      { pt: "ligação", en: "connection", sentence: "A ligação está instável.", audio: "ligacao" },
      { pt: "servidor", en: "server", sentence: "O servidor está offline.", audio: "servidor" },
      { pt: "base de dados", en: "database", sentence: "A base de dados foi actualizada.", audio: "base-dados" },
      { pt: "cópia de segurança", en: "backup", sentence: "Fiz uma cópia de segurança.", audio: "copia-seguranca" },
      { pt: "vírus", en: "virus", sentence: "O computador tem um vírus.", audio: "virus" },
      { pt: "antivírus", en: "antivirus", sentence: "O antivírus detectou uma ameaça.", audio: "antivirus" },
      { pt: "palavra-passe", en: "password", sentence: "Esqueci-me da palavra-passe.", audio: "palavra-passe" },
      { pt: "conta", en: "account", sentence: "Criei uma nova conta.", audio: "conta" },
      { pt: "perfil", en: "profile", sentence: "Actualizei o meu perfil.", audio: "perfil" },
      { pt: "configurações", en: "settings", sentence: "Mudei as configurações.", audio: "configuracoes" }
    ]
  }
};

// Main App Component
const PortugueseVocabApp = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [currentView, setCurrentView] = useState('home');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [userProgress, setUserProgress] = useState({});
  const [currentFlashcard, setCurrentFlashcard] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [quizMode, setQuizMode] = useState(false);
  const [quizData, setQuizData] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showQuizResult, setShowQuizResult] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(true);

  // Initialize user progress and load TTS library
  useEffect(() => {
    const savedProgress = localStorage.getItem('portuguese-vocab-progress');
    if (savedProgress) {
      setUserProgress(JSON.parse(savedProgress));
    }
    
    // Load ResponsiveVoice TTS library
    const script = document.createElement('script');
    script.src = 'https://code.responsivevoice.org/responsivevoice.js?key=FREE';
    script.async = true;
    script.onload = () => {
      console.log('ResponsiveVoice loaded');
      setSpeechSupported(true);
    };
    script.onerror = () => {
      console.log('ResponsiveVoice failed to load');
      setSpeechSupported(false);
    };
    document.head.appendChild(script);
    
    return () => {
      if (document.head.contains(script)) {
        document.head.removeChild(script);
      }
    };
  }, []);

  // Save progress to localStorage
  const saveProgress = useCallback((progress) => {
    setUserProgress(progress);
    localStorage.setItem('portuguese-vocab-progress', JSON.stringify(progress));
  }, []);

// Google Cloud Text-to-Speech API for European Portuguese
const speakText = async (text, isWord = false) => {
  setIsPlaying(true);
  console.log('Using Google Cloud TTS European Portuguese:', text);
  
  try {
    // Google Cloud TTS API endpoint
    const API_KEY = 'AIzaSyASAIxU9kr7XC6K8CFPFx-nsJxAobbqQZw'; // Get from Google Cloud Console
    const endpoint = `https://texttospeech.googleapis.com/v1/text:synthesize?key=${API_KEY}`;
    
    const requestBody = {
      input: {
        text: text
      },
      voice: {
        languageCode: 'pt-PT',        // European Portuguese
        name: 'pt-PT-Standard-A',     // Female European Portuguese voice
        ssmlGender: 'FEMALE'
      },
      audioConfig: {
        audioEncoding: 'MP3',
        speakingRate: isWord ? 0.75 : 0.85,  // Slower for words
        pitch: -2.0,                          // Slightly lower pitch
        volumeGainDb: 0.0
      }
    };
    
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody)
    });
    
    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }
    
    const data = await response.json();
    
    // Convert base64 audio to playable format
    const audioContent = data.audioContent;
    const audioBlob = new Blob([Uint8Array.from(atob(audioContent), c => c.charCodeAt(0))], {
      type: 'audio/mp3'
    });
    
    const audioUrl = URL.createObjectURL(audioBlob);
    const audio = new Audio(audioUrl);
    
    audio.oncanplaythrough = () => {
      console.log('✅ Google Cloud European Portuguese ready');
      audio.play();
    };
    
    audio.onended = () => {
      console.log('✅ European Portuguese finished');
      setIsPlaying(false);
      URL.revokeObjectURL(audioUrl); // Clean up
    };
    
    audio.onerror = (error) => {
      console.log('❌ Audio play error:', error);
      setIsPlaying(false);
      URL.revokeObjectURL(audioUrl);
    };
    
    audio.load();
    
  } catch (error) {
    console.log('❌ Google Cloud TTS error:', error);
    setIsPlaying(false);
    
    // Fallback to demo version (without API key)
    tryDemoVersion(text);
  }
};

// Demo version without API key (for testing)
const tryDemoVersion = (text) => {
  console.log('Using demo European Portuguese guide');
  
  const demoAudio = () => {
    // Create a simple beep sound as placeholder
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.5);
    
    setTimeout(() => {
      setIsPlaying(false);
      alert(`🇵🇹 "${text}" - European Portuguese\n\nDemo mode: Real voice needs Google Cloud API key\n\nGet API key from: https://cloud.google.com/text-to-speech`);
    }, 600);
  };
  
  demoAudio();
};

  // Mark word as known or difficult
  const markWord = (category, wordIndex, status) => {
    const newProgress = { ...userProgress };
    if (!newProgress[category]) {
      newProgress[category] = {};
    }
    newProgress[category][wordIndex] = status;
    saveProgress(newProgress);
  };

  // Get word status
  const getWordStatus = (category, wordIndex) => {
    return userProgress[category]?.[wordIndex] || 'unseen';
  };

  // Generate quiz questions
  const generateQuiz = (category, mixed = false) => {
    let words = [];
    
    if (mixed) {
      // Mix words from all categories
      Object.keys(vocabularyData).forEach(cat => {
        words = [...words, ...vocabularyData[cat].words.map(w => ({ ...w, category: cat }))];
      });
    } else {
      words = vocabularyData[category].words.map(w => ({ ...w, category }));
    }

    // Shuffle and take 10 questions
    const shuffled = words.sort(() => Math.random() - 0.5).slice(0, 10);
    
    const questions = shuffled.map(word => {
      const questionTypes = ['meaning', 'fillBlank', 'sentence'];
      const type = questionTypes[Math.floor(Math.random() * questionTypes.length)];
      
      if (type === 'meaning') {
        // Generate wrong answers from other words
        const wrongAnswers = words
          .filter(w => w.pt !== word.pt)
          .sort(() => Math.random() - 0.5)
          .slice(0, 3)
          .map(w => w.en);
        
        const options = [word.en, ...wrongAnswers].sort(() => Math.random() - 0.5);
        
        return {
          type: 'meaning',
          question: `What does "${word.pt}" mean?`,
          options,
          correct: word.en,
          word
        };
      } else if (type === 'fillBlank') {
        const sentence = word.sentence.replace(word.pt, '____');
        const wrongAnswers = words
          .filter(w => w.pt !== word.pt)
          .sort(() => Math.random() - 0.5)
          .slice(0, 3)
          .map(w => w.pt);
        
        const options = [word.pt, ...wrongAnswers].sort(() => Math.random() - 0.5);
        
        return {
          type: 'fillBlank',
          question: `Fill in the blank: ${sentence}`,
          options,
          correct: word.pt,
          word
        };
      } else {
        // Sentence type
        const wrongAnswers = words
          .filter(w => w.pt !== word.pt)
          .sort(() => Math.random() - 0.5)
          .slice(0, 3)
          .map(w => w.pt);
        
        const options = [word.pt, ...wrongAnswers].sort(() => Math.random() - 0.5);
        
        return {
          type: 'sentence',
          question: `Which word fits this sentence: "${word.sentence.replace(word.pt, '____')}"?`,
          options,
          correct: word.pt,
          word
        };
      }
    });

    return questions;
  };

  // Start quiz
  const startQuiz = (category, mixed = false) => {
    const questions = generateQuiz(category, mixed);
    setQuizData(questions);
    setCurrentQuestion(0);
    setQuizScore(0);
    setSelectedAnswer(null);
    setShowQuizResult(false);
    setQuizMode(true);
    setCurrentView('quiz');
  };

  // Handle quiz answer
  const handleQuizAnswer = (answer) => {
    setSelectedAnswer(answer);
    setShowQuizResult(true);
    
    if (answer === quizData[currentQuestion].correct) {
      setQuizScore(prev => prev + 1);
    }
  };

  // Next quiz question
  const nextQuestion = () => {
    if (currentQuestion < quizData.length - 1) {
      setCurrentQuestion(prev => prev + 1);
      setSelectedAnswer(null);
      setShowQuizResult(false);
    } else {
      // Quiz finished
      setQuizMode(false);
      setCurrentView('quizComplete');
    }
  };

  // Navigation Components
  const Navigation = () => (
    <nav className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border-b px-4 py-3`}>
      <div className="flex items-center justify-between max-w-6xl mx-auto">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => {
              setCurrentView('home');
              setSelectedCategory(null);
              setQuizMode(false);
            }}
            className="flex items-center space-x-2"
          >
            <BookOpen className="w-6 h-6 text-blue-500" />
            <span className={`font-bold text-lg ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Portuguese Vocab
            </span>
          </button>
        </div>
        
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setCurrentView('progress')}
            className={`p-2 rounded-lg ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}
          >
            <BarChart3 className={`w-5 h-5 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`} />
          </button>
          
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`p-2 rounded-lg ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}
          >
            {darkMode ? (
              <Sun className="w-5 h-5 text-yellow-500" />
            ) : (
              <Moon className="w-5 h-5 text-gray-600" />
            )}
          </button>
        </div>
      </div>
    </nav>
  );

  // Home View
  const HomeView = () => (
    <div className="max-w-4xl mx-auto p-6">
      <div className="text-center mb-8">
        <h1 className={`text-4xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
          Learn European Portuguese
        </h1>
        <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
          Master vocabulary with flashcards, quizzes, and pronunciation practice
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {Object.entries(vocabularyData).map(([key, category]) => {
          const progress = userProgress[key] || {};
          const totalWords = category.words.length;
          const knownWords = Object.values(progress).filter(status => status === 'known').length;
          const progressPercent = totalWords > 0 ? (knownWords / totalWords) * 100 : 0;

          return (
            <div
              key={key}
              className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} 
                         border rounded-xl p-6 hover:shadow-lg transition-shadow cursor-pointer group`}
              onClick={() => {
                setSelectedCategory(key);
                setCurrentView('flashcards');
                setCurrentFlashcard(0);
                setShowAnswer(false);
              }}
            >
              <div className="flex items-center mb-4">
                <div className={`w-12 h-12 ${category.color} rounded-lg flex items-center justify-center mr-4`}>
                  <BookOpen className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    {category.name}
                  </h3>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    {totalWords} words
                  </p>
                </div>
              </div>
              
              <div className="mb-4">
                <div className="flex justify-between text-sm mb-1">
                  <span className={darkMode ? 'text-gray-400' : 'text-gray-500'}>Progress</span>
                  <span className={darkMode ? 'text-gray-400' : 'text-gray-500'}>{Math.round(progressPercent)}%</span>
                </div>
                <div className={`w-full ${darkMode ? 'bg-gray-700' : 'bg-gray-200'} rounded-full h-2`}>
                  <div 
                    className={`${category.color} h-2 rounded-full transition-all duration-300`}
                    style={{ width: `${progressPercent}%` }}
                  ></div>
                </div>
              </div>
              
              <div className="flex space-x-2">
                <button
                  className={`flex-1 ${category.color} text-white px-3 py-2 rounded-lg text-sm font-medium
                             hover:opacity-90 transition-opacity`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedCategory(key);
                    setCurrentView('flashcards');
                    setCurrentFlashcard(0);
                    setShowAnswer(false);
                  }}
                >
                  Study
                </button>
                <button
                  className={`flex-1 ${darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'} 
                             ${darkMode ? 'text-gray-300' : 'text-gray-700'} px-3 py-2 rounded-lg text-sm font-medium
                             transition-colors`}
                  onClick={(e) => {
                    e.stopPropagation();
                    startQuiz(key);
                  }}
                >
                  Quiz
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} 
                       border rounded-xl p-6 mb-6`}>
        <h2 className={`text-xl font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
          Mixed Practice
        </h2>
        <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'} mb-4`}>
          Practice vocabulary from all categories combined
        </p>
        <button
          onClick={() => startQuiz(null, true)}
          className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-6 py-3 rounded-lg font-medium
                     hover:from-purple-600 hover:to-blue-600 transition-all transform hover:scale-105
                     flex items-center space-x-2"
        >
          <Shuffle className="w-5 h-5" />
          <span>Mixed Quiz</span>
        </button>
      </div>

      {/* Audio Help Section */}
      <div className={`${darkMode ? 'bg-blue-900 border-blue-700' : 'bg-blue-50 border-blue-200'} 
                       border rounded-xl p-6`}>
        <h2 className={`text-lg font-semibold mb-3 ${darkMode ? 'text-blue-100' : 'text-blue-800'}`}>
          🔊 Ses Özelliği Hakkında
        </h2>
        <div className={`${darkMode ? 'text-blue-200' : 'text-blue-700'} text-sm space-y-2`}>
          <p><strong>Ses çalmıyorsa şunları deneyin:</strong></p>
          <ul className="list-disc list-inside space-y-1 ml-4">
            <li>Sağ üstteki 🔊 butonuna tıklayarak test edin</li>
            <li>Chrome veya Firefox tarayıcısı kullanın</li>
            <li>Sistem ses seviyesini kontrol edin</li>
            <li>Sayfayı yenileyin (F5 tuşu)</li>
            <li>Tarayıcı ses iznini kabul edin</li>
            <li>Reklam engelleyiciyi devre dışı bırakın</li>
          </ul>
          <div className="mt-3 p-3 bg-white bg-opacity-20 rounded-lg">
            <p className="font-semibold">💡 Ses çalmazsa ne olur?</p>
            <p>Her kelime için <strong>fonetik telaffuz rehberi</strong> gösterilir. Örneğin:</p>
            <p>• "olá" → [o-LÁ] (vurgu Á hecesinde)</p>
            <p>• "obrigado" → [o-bri-GA-du] (vurgu GA hecesinde)</p>
          </div>
        </div>
      </div>
    </div>
  );

  // Flashcard View
  const FlashcardView = () => {
    if (!selectedCategory || !vocabularyData[selectedCategory]) return null;

    const category = vocabularyData[selectedCategory];
    const word = category.words[currentFlashcard];
    const wordStatus = getWordStatus(selectedCategory, currentFlashcard);

    return (
      <div className="max-w-2xl mx-auto p-6">
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => setCurrentView('home')}
            className={`flex items-center space-x-2 ${darkMode ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-900'}`}
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back</span>
          </button>
          
          <div className={`text-center ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
            <h2 className="text-lg font-semibold">{category.name}</h2>
            <p className="text-sm">
              {currentFlashcard + 1} of {category.words.length}
            </p>
          </div>
          
          <button
            onClick={() => startQuiz(selectedCategory)}
            className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors
                       flex items-center space-x-2"
          >
            <Brain className="w-4 h-4" />
            <span>Quiz</span>
          </button>
        </div>

        <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} 
                         border rounded-2xl p-8 mb-6 min-h-96 flex flex-col justify-center relative`}>
          <div className="absolute top-4 right-4">
            <span className={`px-2 py-1 rounded-full text-xs font-medium
              ${wordStatus === 'known' ? 'bg-green-100 text-green-800' : 
                wordStatus === 'difficult' ? 'bg-red-100 text-red-800' :
                'bg-gray-100 text-gray-600'}`}>
              {wordStatus === 'known' ? 'Known' : 
               wordStatus === 'difficult' ? 'Difficult' : 'New'}
            </span>
          </div>

          <div className="text-center">
            {!showAnswer ? (
              <div>
                <h3 className={`text-4xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {word.pt}
                </h3>
                <button
                  onClick={() => speakText(word.pt, true)}
                  className="bg-blue-500 text-white p-3 rounded-full hover:bg-blue-600 transition-colors mb-6"
                >
                  <Play className="w-6 h-6" />
                </button>
                <p className={`text-lg ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  Click to reveal meaning
                </p>
              </div>
            ) : (
              <div>
                <h3 className={`text-4xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {word.pt}
                </h3>
                <p className="text-2xl text-blue-500 font-semibold mb-4">
                  {word.en}
                </p>
                <div className="mb-6">
                  <p className={`text-lg mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    {word.sentence}
                  </p>
                  <button
                    onClick={() => speakText(word.sentence)}
                    disabled={isPlaying}
                    className={`${isPlaying ? 'bg-green-400' : 'bg-green-500 hover:bg-green-600'} 
                               text-white p-2 rounded-full transition-colors disabled:cursor-not-allowed
                               flex items-center justify-center`}
                  >
                    {isPlaying ? (
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    ) : (
                      <Play className="w-4 h-4" />
                    )}
                  </button>
                </div>
                
                <div className="flex justify-center space-x-4">
                  <button
                    onClick={() => markWord(selectedCategory, currentFlashcard, 'difficult')}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors
                      ${wordStatus === 'difficult' 
                        ? 'bg-red-500 text-white' 
                        : `${darkMode ? 'bg-gray-700 hover:bg-red-500' : 'bg-gray-200 hover:bg-red-500'} 
                           ${darkMode ? 'text-gray-300 hover:text-white' : 'text-gray-700 hover:text-white'}`
                      }`}
                  >
                    <X className="w-4 h-4 inline mr-1" />
                    Difficult
                  </button>
                  <button
                    onClick={() => markWord(selectedCategory, currentFlashcard, 'known')}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors
                      ${wordStatus === 'known' 
                        ? 'bg-green-500 text-white' 
                        : `${darkMode ? 'bg-gray-700 hover:bg-green-500' : 'bg-gray-200 hover:bg-green-500'} 
                           ${darkMode ? 'text-gray-300 hover:text-white' : 'text-gray-700 hover:text-white'}`
                      }`}
                  >
                    <Check className="w-4 h-4 inline mr-1" />
                    Known
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="flex justify-between items-center">
          <button
            onClick={() => {
              if (currentFlashcard > 0) {
                setCurrentFlashcard(prev => prev - 1);
                setShowAnswer(false);
              }
            }}
            disabled={currentFlashcard === 0}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors
              ${currentFlashcard === 0 
                ? `${darkMode ? 'bg-gray-800 text-gray-600' : 'bg-gray-200 text-gray-400'} cursor-not-allowed`
                : `${darkMode ? 'bg-gray-700 hover:bg-gray-600 text-gray-300' : 'bg-gray-200 hover:bg-gray-300 text-gray-700'}`
              }`}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Previous</span>
          </button>

          <button
            onClick={() => setShowAnswer(!showAnswer)}
            className={`px-6 py-3 rounded-lg font-medium transition-all transform hover:scale-105
              ${showAnswer 
                ? `${darkMode ? 'bg-gray-700 hover:bg-gray-600 text-gray-300' : 'bg-gray-200 hover:bg-gray-300 text-gray-700'}`
                : 'bg-blue-500 hover:bg-blue-600 text-white'
              }`}
          >
            {showAnswer ? 'Hide Answer' : 'Show Answer'}
          </button>

          <button
            onClick={() => {
              if (currentFlashcard < category.words.length - 1) {
                setCurrentFlashcard(prev => prev + 1);
                setShowAnswer(false);
              }
            }}
            disabled={currentFlashcard === category.words.length - 1}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors
              ${currentFlashcard === category.words.length - 1
                ? `${darkMode ? 'bg-gray-800 text-gray-600' : 'bg-gray-200 text-gray-400'} cursor-not-allowed`
                : `${darkMode ? 'bg-gray-700 hover:bg-gray-600 text-gray-300' : 'bg-gray-200 hover:bg-gray-300 text-gray-700'}`
              }`}
          >
            <span>Next</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  };

  // Quiz View
  const QuizView = () => {
    if (!quizData || !quizData[currentQuestion]) return null;

    const question = quizData[currentQuestion];

    return (
      <div className="max-w-2xl mx-auto p-6">
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => {
              setQuizMode(false);
              setCurrentView('home');
            }}
            className={`flex items-center space-x-2 ${darkMode ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-900'}`}
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back</span>
          </button>
          
          <div className={`text-center ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
            <h2 className="text-lg font-semibold">Quiz</h2>
            <p className="text-sm">
              Question {currentQuestion + 1} of {quizData.length}
            </p>
          </div>
          
          <div className={`text-right ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
            <p className="text-sm">Score</p>
            <p className="text-lg font-semibold">{quizScore}/{quizData.length}</p>
          </div>
        </div>

        <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} 
                         border rounded-2xl p-8 mb-6`}>
          <h3 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            {question.question}
          </h3>

          {question.word && (
            <div className="mb-6 text-center">
              <button
                onClick={() => speakText(question.word.pt, true)}
                disabled={isPlaying}
                className={`${isPlaying ? 'bg-blue-400' : 'bg-blue-500 hover:bg-blue-600'} 
                           text-white p-2 rounded-full transition-colors disabled:cursor-not-allowed
                           flex items-center justify-center mx-auto`}
              >
                {isPlaying ? (
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <Play className="w-4 h-4" />
                )}
              </button>
              {!speechSupported && (
                <p className="text-xs text-red-500 mt-2">
                  Ses özelliği bu tarayıcıda desteklenmiyor
                </p>
              )}
            </div>
          )}

          <div className="space-y-3">
            {question.options.map((option, index) => (
              <button
                key={index}
                onClick={() => !showQuizResult && handleQuizAnswer(option)}
                disabled={showQuizResult}
                className={`w-full p-4 rounded-lg text-left transition-all
                  ${showQuizResult
                    ? option === question.correct
                      ? 'bg-green-500 text-white'
                      : option === selectedAnswer && option !== question.correct
                      ? 'bg-red-500 text-white'
                      : `${darkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-700'}`
                    : `${darkMode ? 'bg-gray-700 hover:bg-gray-600 text-gray-300' : 'bg-gray-100 hover:bg-gray-200 text-gray-700'}`
                  }`}
              >
                <span className="font-medium mr-3">
                  {String.fromCharCode(65 + index)}.
                </span>
                {option}
              </button>
            ))}
          </div>

          {showQuizResult && (
            <div className="mt-6 text-center">
              <p className={`text-lg font-semibold mb-4
                ${selectedAnswer === question.correct ? 'text-green-500' : 'text-red-500'}`}>
                {selectedAnswer === question.correct ? 'Correct! 🎉' : 'Incorrect 😞'}
              </p>
              <button
                onClick={nextQuestion}
                className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors"
              >
                {currentQuestion < quizData.length - 1 ? 'Next Question' : 'Finish Quiz'}
              </button>
            </div>
          )}
        </div>

        <div className={`w-full ${darkMode ? 'bg-gray-700' : 'bg-gray-200'} rounded-full h-2`}>
          <div 
            className="bg-blue-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `${((currentQuestion + 1) / quizData.length) * 100}%` }}
          ></div>
        </div>
      </div>
    );
  };

  // Quiz Complete View
  const QuizCompleteView = () => {
    const percentage = Math.round((quizScore / quizData.length) * 100);
    
    return (
      <div className="max-w-2xl mx-auto p-6 text-center">
        <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} 
                         border rounded-2xl p-8`}>
          <div className="text-6xl mb-4">
            {percentage >= 80 ? '🎉' : percentage >= 60 ? '👍' : '📚'}
          </div>
          
          <h2 className={`text-3xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Quiz Complete!
          </h2>
          
          <div className="mb-6">
            <div className={`text-6xl font-bold mb-2 ${
              percentage >= 80 ? 'text-green-500' : 
              percentage >= 60 ? 'text-yellow-500' : 'text-red-500'
            }`}>
              {percentage}%
            </div>
            <p className={`text-xl ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              {quizScore} out of {quizData.length} correct
            </p>
          </div>

          <div className="space-y-3">
            <button
              onClick={() => setCurrentView('home')}
              className="w-full bg-blue-500 text-white py-3 rounded-lg hover:bg-blue-600 transition-colors"
            >
              Back to Home
            </button>
            
            <button
              onClick={() => {
                if (selectedCategory) {
                  startQuiz(selectedCategory);
                } else {
                  startQuiz(null, true);
                }
              }}
              className={`w-full ${darkMode ? 'bg-gray-700 hover:bg-gray-600 text-gray-300' : 'bg-gray-200 hover:bg-gray-300 text-gray-700'} 
                         py-3 rounded-lg transition-colors`}
            >
              Try Again
            </button>
            
            {selectedCategory && (
              <button
                onClick={() => {
                  setCurrentView('flashcards');
                  setCurrentFlashcard(0);
                  setShowAnswer(false);
                }}
                className={`w-full ${darkMode ? 'bg-gray-700 hover:bg-gray-600 text-gray-300' : 'bg-gray-200 hover:bg-gray-300 text-gray-700'} 
                           py-3 rounded-lg transition-colors`}
              >
                Study Flashcards
              </button>
            )}
          </div>
        </div>
      </div>
    );
  };

  // Progress View
  const ProgressView = () => {
    const totalWords = Object.values(vocabularyData).reduce((sum, cat) => sum + cat.words.length, 0);
    const totalKnown = Object.entries(userProgress).reduce((sum, [category, progress]) => {
      return sum + Object.values(progress).filter(status => status === 'known').length;
    }, 0);
    const totalDifficult = Object.entries(userProgress).reduce((sum, [category, progress]) => {
      return sum + Object.values(progress).filter(status => status === 'difficult').length;
    }, 0);

    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => setCurrentView('home')}
            className={`flex items-center space-x-2 ${darkMode ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-900'}`}
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back</span>
          </button>
          
          <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Your Progress
          </h1>
          
          <div className="w-20"></div>
        </div>

        {/* Overall Progress */}
        <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} 
                         border rounded-xl p-6 mb-6`}>
          <h2 className={`text-xl font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Overall Statistics
          </h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-500 mb-2">{totalWords}</div>
              <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Total Words</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-500 mb-2">{totalKnown}</div>
              <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Words Known</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-red-500 mb-2">{totalDifficult}</div>
              <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Difficult Words</div>
            </div>
          </div>
          
          <div className="mt-6">
            <div className="flex justify-between text-sm mb-2">
              <span className={darkMode ? 'text-gray-400' : 'text-gray-500'}>Overall Progress</span>
              <span className={darkMode ? 'text-gray-400' : 'text-gray-500'}>
                {Math.round((totalKnown / totalWords) * 100)}%
              </span>
            </div>
            <div className={`w-full ${darkMode ? 'bg-gray-700' : 'bg-gray-200'} rounded-full h-3`}>
              <div 
                className="bg-gradient-to-r from-green-400 to-blue-500 h-3 rounded-full transition-all duration-500"
                style={{ width: `${(totalKnown / totalWords) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Category Progress */}
        <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} 
                         border rounded-xl p-6`}>
          <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Progress by Category
          </h2>
          
          <div className="space-y-4">
            {Object.entries(vocabularyData).map(([key, category]) => {
              const progress = userProgress[key] || {};
              const totalWords = category.words.length;
              const knownWords = Object.values(progress).filter(status => status === 'known').length;
              const difficultWords = Object.values(progress).filter(status => status === 'difficult').length;
              const progressPercent = totalWords > 0 ? (knownWords / totalWords) * 100 : 0;

              return (
                <div
                  key={key}
                  className={`${darkMode ? 'bg-gray-700' : 'bg-gray-50'} rounded-lg p-4`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center">
                      <div className={`w-8 h-8 ${category.color} rounded-lg flex items-center justify-center mr-3`}>
                        <BookOpen className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                          {category.name}
                        </h3>
                        <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                          {knownWords}/{totalWords} known • {difficultWords} difficult
                        </p>
                      </div>
                    </div>
                    <span className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      {Math.round(progressPercent)}%
                    </span>
                  </div>
                  
                  <div className={`w-full ${darkMode ? 'bg-gray-600' : 'bg-gray-200'} rounded-full h-2`}>
                    <div 
                      className={`${category.color} h-2 rounded-full transition-all duration-300`}
                      style={{ width: `${progressPercent}%` }}
                    ></div>
                  </div>
                  
                  <div className="flex justify-between mt-3">
                    <button
                      onClick={() => {
                        setSelectedCategory(key);
                        setCurrentView('flashcards');
                        setCurrentFlashcard(0);
                        setShowAnswer(false);
                      }}
                      className={`text-sm ${category.color.replace('bg-', 'text-')} hover:underline`}
                    >
                      Study Category
                    </button>
                    <button
                      onClick={() => startQuiz(key)}
                      className={`text-sm ${darkMode ? 'text-gray-400 hover:text-gray-300' : 'text-gray-500 hover:text-gray-700'}`}
                    >
                      Take Quiz
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Difficult Words Section */}
        {totalDifficult > 0 && (
          <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} 
                           border rounded-xl p-6 mt-6`}>
            <h2 className={`text-xl font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Words to Review
            </h2>
            <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} mb-4`}>
              Focus on these {totalDifficult} words you've marked as difficult
            </p>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
              {Object.entries(userProgress).map(([categoryKey, progress]) => {
                const category = vocabularyData[categoryKey];
                return Object.entries(progress)
                  .filter(([_, status]) => status === 'difficult')
                  .map(([wordIndex, _]) => {
                    const word = category.words[parseInt(wordIndex)];
                    return (
                      <div
                        key={`${categoryKey}-${wordIndex}`}
                        className={`${darkMode ? 'bg-gray-700' : 'bg-red-50'} p-3 rounded-lg border 
                                   ${darkMode ? 'border-gray-600' : 'border-red-200'}`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                            {word.pt}
                          </span>
                          <button
                            onClick={() => speakText(word.pt, true)}
                            disabled={isPlaying}
                            className={`${isPlaying ? 'text-blue-400' : 'text-blue-500 hover:text-blue-600'} 
                                       disabled:cursor-not-allowed transition-colors`}
                          >
                            {isPlaying ? (
                              <div className="w-3 h-3 border border-current border-t-transparent rounded-full animate-spin"></div>
                            ) : (
                              <Play className="w-3 h-3" />
                            )}
                          </button>
                        </div>
                        <p className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                          {word.en}
                        </p>
                        <div className="flex justify-between items-center mt-2">
                          <span className={`text-xs px-2 py-1 rounded ${category.color} text-white`}>
                            {category.name}
                          </span>
                          <button
                            onClick={() => markWord(categoryKey, parseInt(wordIndex), 'known')}
                            className="text-xs text-green-600 hover:text-green-700"
                          >
                            Mark as Known
                          </button>
                        </div>
                      </div>
                    );
                  });
              })}
            </div>
          </div>
        )}
      </div>
    );
  };

  // Main render
  return (
    <div className={`min-h-screen transition-colors ${
      darkMode ? 'bg-gray-900' : 'bg-gray-50'
    }`}>
      <Navigation />
      
      <main className="pb-6">
        {currentView === 'home' && <HomeView />}
        {currentView === 'flashcards' && <FlashcardView />}
        {currentView === 'quiz' && <QuizView />}
        {currentView === 'quizComplete' && <QuizCompleteView />}
        {currentView === 'progress' && <ProgressView />}
      </main>

      {/* Footer */}
      <footer className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} 
                         border-t py-6 mt-8`}>
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} text-sm`}>
            European Portuguese Vocabulary Learning App • Made with ❤️ for language learners
          </p>
          {!speechSupported && (
            <p className="text-red-500 text-xs mt-2">
              ⚠️ Ses özelliği bu tarayıcıda desteklenmiyor. Chrome, Firefox veya Safari kullanın.
            </p>
          )}
          <div className="flex justify-center space-x-6 mt-4">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              <span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                {totalWords} Total Words
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                European Portuguese
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <div className={`w-3 h-3 ${speechSupported ? 'bg-purple-500' : 'bg-gray-400'} rounded-full`}></div>
              <span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                Audio {speechSupported ? 'Available' : 'Unavailable'}
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

// Helper to get total words count
const totalWords = Object.values(vocabularyData).reduce((sum, cat) => sum + cat.words.length, 0);

export default PortugueseVocabApp;