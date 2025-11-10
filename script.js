
document.addEventListener("DOMContentLoaded", function() {
    
    // 1. Efeito de Digitação na seção de Perfil
    const profileTextElement = document.getElementById('typing-text');
    
    // Texto completo do perfil (copiado do index.html para o JS)
    const textToType = 'Profissional com experiência na área de Suporte Técnico em TI, atuando na manutenção de computadores, formatação, instalação de sistemas e atendimento ao usuário (presencial e remoto). Possuo conhecimento em redes, pacote Office, configuração de equipamentos e diagnóstico de falhas. Sou proativo, comunicativo, tenho facilidade de aprendizado e foco na resolução de problemas. Busco crescimento na área de tecnologia e estou sempre em busca de novos conhecimentos.'; 
    
    let charIndex = 0;
    const delay = 30; // 30ms entre cada caractere

    // Limpa o conteúdo inicial do elemento para o efeito
    if (profileTextElement) {
        profileTextElement.textContent = ''; 
    }

    // Função que simula a digitação
    function typeWriter() {
        if (charIndex < textToType.length) {
            if (profileTextElement) {
                profileTextElement.textContent += textToType.charAt(charIndex);
                charIndex++;
                setTimeout(typeWriter, delay);
            }
        }
    }

    // Inicia a digitação após um pequeno delay
    setTimeout(typeWriter, 500);


    // 2. Animação das Barras de Skills (gatilho ao rolar a página)
    const skillItems = document.querySelectorAll('.skill-item');
    const skillsSection = document.querySelector('.skills-section');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            // Se a seção de skills estiver visível (intersecting)
            if (entry.isIntersecting) {
                skillItems.forEach(item => {
                    if (!item.classList.contains('loaded')) {
                        // 1. Adiciona a classe 'loaded' para iniciar a transição CSS
                        item.classList.add('loaded');
                        
                        // 2. Define a variável CSS (--level) para a largura da barra
                        const level = item.getAttribute('data-level');
                        item.style.setProperty('--level', level); 
                    }
                });
                // Para de observar depois de animar
                observer.unobserve(skillsSection); 
            }
        });
    }, {
        threshold: 0.5 // Aciona quando 50% da seção de skills estiver visível
    });

    // Começa a observar a seção de skills
    if (skillsSection) {
        observer.observe(skillsSection);
    }
});