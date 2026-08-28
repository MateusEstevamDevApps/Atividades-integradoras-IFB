// biblioteca/util.js

/**
 * Valida o formato de e-mail.
 * Retorna true se contiver '@' e terminar em '.com' ou '.edu.br'.
 */
function validarEmail(email) {
    if (typeof email !== 'string') return false;
    return email.includes('@') && (email.endsWith('.com') || email.endsWith('.edu.br'));
}

/**
 * Valida a matrícula.
 * Regra: deve ser uma string com exatamente 6 dígitos numéricos.
 */
function validarMatricula(matricula) {
    if (typeof matricula !== 'string') return false;
    return /^\d{6}$/.test(matricula);
}

/**
 * Valida formato do CPF.
 * Regra: 11 dígitos numéricos, aceitando com ou sem pontuação.
 * Esta é uma validação simplificada de formato e não verifica os dígitos calculados.
 */
function validarCPF(cpf) {
    if (typeof cpf !== 'string') return false;
    // Remove pontuação (pontos e hífen)
    const cpfLimpo = cpf.replace(/[.\-]/g, '');
    return /^\d{11}$/.test(cpfLimpo);
}

module.exports = {
    validarEmail,
    validarMatricula,
    validarCPF
};

