"use strict";

/*
 * ============================================================
 * MONITORIA CEMCS
 * JavaScript principal
 * ============================================================
 *
 * Responsabilidades:
 * - Login e validação
 * - Autenticação simulada
 * - Proteção do dashboard
 * - Navegação entre seções
 * - Menu responsivo
 * - Agendamento
 * - Validação dos agendamentos
 * - Cancelamento
 * - Atualização dinâmica do dashboard
 * - Feedback visual
 * - Persistência com localStorage
 *
 * ============================================================
 */

document.addEventListener("DOMContentLoaded", () => {

    const isLoginPage =
        document.getElementById("loginForm") !== null;

    const isDashboardPage =
        document.getElementById("appointmentForm") !== null;

    if (isLoginPage) {
        initLogin();
    }

    if (isDashboardPage) {
        initDashboard();
    }

});


/* ============================================================
   CONFIGURAÇÕES
============================================================ */

const STORAGE_KEYS = {
    AUTH: "monitoriaCemcsAuth",
    APPOINTMENTS: "monitoriaCemcsAppointments"
};

const DEMO_USER = {
    email: "aluno@cemcs.com",
    password: "123456"
};


/* ============================================================
   LOGIN
============================================================ */

function initLogin() {

    /*
     * Se o usuário já estiver autenticado,
     * direciona diretamente para o dashboard.
     */
    if (isAuthenticated()) {
        window.location.href = "dashboard.html";
        return;
    }

    const loginForm =
        document.getElementById("loginForm");

    const emailInput =
        document.getElementById("email");

    const passwordInput =
        document.getElementById("password");

    const togglePassword =
        document.getElementById("togglePassword");

    loginForm.addEventListener("submit", handleLogin);

    togglePassword.addEventListener("click", () => {

        const isPassword =
            passwordInput.type === "password";

        passwordInput.type =
            isPassword ? "text" : "password";

        togglePassword.textContent =
            isPassword ? "🙈" : "👁";

    });

    /*
     * Limpa erros enquanto o usuário digita.
     */
    emailInput.addEventListener("input", () => {
        clearFieldError("email");
    });

    passwordInput.addEventListener("input", () => {
        clearFieldError("password");
    });
}


function handleLogin(event) {

    event.preventDefault();

    const emailInput =
        document.getElementById("email");

    const passwordInput =
        document.getElementById("password");

    const email =
        emailInput.value.trim();

    const password =
        passwordInput.value;

    let isValid = true;

    clearAllLoginErrors();

    /*
     * Validação do e-mail
     */
    if (!email) {

        showFieldError(
            "email",
            "O e-mail é obrigatório."
        );

        isValid = false;

    } else if (!isValidEmail(email)) {

        showFieldError(
            "email",
            "Digite um e-mail válido."
        );

        isValid = false;
    }

    /*
     * Validação da senha
     */
    if (!password) {

        showFieldError(
            "password",
            "A senha é obrigatória."
        );

        isValid = false;

    } else if (password.length < 6) {

        showFieldError(
            "password",
            "A senha deve possuir pelo menos 6 caracteres."
        );

        isValid = false;
    }

    if (!isValid) {
        return;
    }

    /*
     * Simulação de autenticação
     */
    if (
        email === DEMO_USER.email &&
        password === DEMO_USER.password
    ) {

        localStorage.setItem(
            STORAGE_KEYS.AUTH,
            JSON.stringify({
                email: email,
                loggedIn: true,
                loginDate: new Date().toISOString()
            })
        );

        showFeedback(
            "loginFeedback",
            "Login realizado com sucesso! Redirecionando...",
            "success"
        );

        setTimeout(() => {

            window.location.href =
                "dashboard.html";

        }, 800);

    } else {

        showFeedback(
            "loginFeedback",
            "E-mail ou senha incorretos. Utilize os dados de demonstração.",
            "error"
        );

    }
}


/* ============================================================
   DASHBOARD
============================================================ */

function initDashboard() {

    /*
     * Proteção da página.
     */
    if (!isAuthenticated()) {

        window.location.href = "index.html";

        return;
    }

    setupDashboardUser();

    setupNavigation();

    setupResponsiveMenu();

    setupLogout();

    setupAppointmentForm();

    setupModal();

    setMinimumDate();

    renderAppointments();

    updateDashboardStatistics();
}


function setupDashboardUser() {

    const userEmail =
        document.getElementById("userEmail");

    if (!userEmail) {
        return;
    }

    const auth =
        getAuthentication();

    if (auth && auth.email) {
        userEmail.textContent = auth.email;
    }
}


/* ============================================================
   AUTENTICAÇÃO
============================================================ */

function isAuthenticated() {

    const auth =
        getAuthentication();

    return Boolean(
        auth &&
        auth.loggedIn === true
    );
}


function getAuthentication() {

    try {

        const data =
            localStorage.getItem(
                STORAGE_KEYS.AUTH
            );

        if (!data) {
            return null;
        }

        return JSON.parse(data);

    } catch (error) {

        console.error(
            "Erro ao recuperar autenticação:",
            error
        );

        return null;
    }
}


function setupLogout() {

    const logoutBtn =
        document.getElementById("logoutBtn");

    if (!logoutBtn) {
        return;
    }

    logoutBtn.addEventListener("click", () => {

        localStorage.removeItem(
            STORAGE_KEYS.AUTH
        );

        showToast(
            "Logout realizado com sucesso.",
            "success"
        );

        setTimeout(() => {

            window.location.href =
                "index.html";

        }, 500);

    });
}


/* ============================================================
   NAVEGAÇÃO
============================================================ */

function setupNavigation() {

    const navLinks =
        document.querySelectorAll(".nav-link");

    const sections =
        document.querySelectorAll(".page-section");

    navLinks.forEach(link => {

        link.addEventListener("click", event => {

            event.preventDefault();

            const targetId =
                link.getAttribute("href").substring(1);

            sections.forEach(section => {

                section.classList.add("hidden");

            });

            const target =
                document.getElementById(targetId);

            if (target) {
                target.classList.remove("hidden");
            }

            navLinks.forEach(item => {

                item.classList.remove("active");

            });

            link.classList.add("active");

            /*
             * Fecha o menu mobile após a navegação.
             */
            const sidebar =
                document.getElementById("sidebar");

            if (sidebar) {
                sidebar.classList.remove("open");
            }

        });

    });
}


/* ============================================================
   MENU RESPONSIVO
============================================================ */

function setupResponsiveMenu() {

    const menuToggle =
        document.getElementById("menuToggle");

    const sidebar =
        document.getElementById("sidebar");

    if (!menuToggle || !sidebar) {
        return;
    }

    menuToggle.addEventListener("click", () => {

        sidebar.classList.toggle("open");

    });
}


/* ============================================================
   AGENDAMENTO
============================================================ */

function setupAppointmentForm() {

    const form =
        document.getElementById("appointmentForm");

    if (!form) {
        return;
    }

    form.addEventListener(
        "submit",
        handleAppointmentSubmit
    );

    /*
     * Remove mensagens de erro ao editar.
     */
    const fields = [
        "studentName",
        "discipline",
        "appointmentDate",
        "appointmentTime"
    ];

    fields.forEach(fieldId => {

        const field =
            document.getElementById(fieldId);

        if (!field) {
            return;
        }

        field.addEventListener("input", () => {

            clearAppointmentError(fieldId);

        });

        field.addEventListener("change", () => {

            clearAppointmentError(fieldId);

        });

    });
}


function handleAppointmentSubmit(event) {

    event.preventDefault();

    const studentName =
        document
            .getElementById("studentName")
            .value
            .trim();

    const discipline =
        document
            .getElementById("discipline")
            .value;

    const date =
        document
            .getElementById("appointmentDate")
            .value;

    const time =
        document
            .getElementById("appointmentTime")
            .value;

    const observation =
        document
            .getElementById("observation")
            .value
            .trim();

    let isValid = true;

    clearAllAppointmentErrors();

    /*
     * Nome
     */
    if (!studentName) {

        showAppointmentError(
            "studentName",
            "Informe o nome do aluno."
        );

        isValid = false;
    } else if (studentName.length < 3) {

        showAppointmentError(
            "studentName",
            "Digite um nome válido."
        );

        isValid = false;
    }

    /*
     * Disciplina
     */
    if (!discipline) {

        showAppointmentError(
            "discipline",
            "Selecione uma disciplina."
        );

        isValid = false;
    }

    /*
     * Data
     */
    if (!date) {

        showAppointmentError(
            "appointmentDate",
            "Selecione uma data."
        );

        isValid = false;

    } else if (isPastDate(date)) {

        showAppointmentError(
            "appointmentDate",
            "A data não pode ser anterior a hoje."
        );

        isValid = false;
    }

    /*
     * Horário
     */
    if (!time) {

        showAppointmentError(
            "appointmentTime",
            "Selecione um horário."
        );

        isValid = false;
    }

    if (!isValid) {
        return;
    }

    /*
     * Verifica se já existe agendamento
     * no mesmo dia e horário.
     */
    const appointments =
        getAppointments();

    const duplicate =
        appointments.some(appointment => {

            return (
                appointment.date === date &&
                appointment.time === time
            );

        });

    if (duplicate) {

        showFeedback(
            "appointmentFeedback",
            "Já existe uma monitoria agendada para essa data e horário.",
            "error"
        );

        return;
    }

    /*
     * Criação do agendamento.
     */
    const newAppointment = {

        id: generateId(),

        studentName,

        discipline,

        date,

        time,

        observation,

        createdAt:
            new Date().toISOString()

    };

    appointments.push(newAppointment);

    saveAppointments(appointments);

    /*
     * Limpa o formulário.
     */
    document
        .getElementById("appointmentForm")
        .reset();

    showFeedback(
        "appointmentFeedback",
        "Monitoria agendada com sucesso!",
        "success"
    );

    showToast(
        "Agendamento realizado com sucesso!",
        "success"
    );

    renderAppointments();

    updateDashboardStatistics();
}


/* ============================================================
   DATAS
============================================================ */

function setMinimumDate() {

    const dateInput =
        document.getElementById("appointmentDate");

    if (!dateInput) {
        return;
    }

    const today =
        getLocalDateString();

    dateInput.min = today;
}


function getLocalDateString(date = new Date()) {

    const year =
        date.getFullYear();

    const month =
        String(date.getMonth() + 1)
            .padStart(2, "0");

    const day =
        String(date.getDate())
            .padStart(2, "0");

    return `${year}-${month}-${day}`;
}


function isPastDate(dateString) {

    return dateString <
        getLocalDateString();

}


function formatDate(dateString) {

    const [year, month, day] =
        dateString.split("-");

    return `${day}/${month}/${year}`;
}


/* ============================================================
   STORAGE DOS AGENDAMENTOS
============================================================ */

function getAppointments() {

    try {

        const data =
            localStorage.getItem(
                STORAGE_KEYS.APPOINTMENTS
            );

        if (!data) {
            return [];
        }

        const appointments =
            JSON.parse(data);

        return Array.isArray(appointments)
            ? appointments
            : [];

    } catch (error) {

        console.error(
            "Erro ao recuperar agendamentos:",
            error
        );

        return [];
    }
}


function saveAppointments(appointments) {

    localStorage.setItem(
        STORAGE_KEYS.APPOINTMENTS,
        JSON.stringify(appointments)
    );
}


/* ============================================================
   RENDERIZAÇÃO
============================================================ */

function renderAppointments() {

    const list =
        document.getElementById(
            "appointmentsList"
        );

    const upcoming =
        document.getElementById(
            "upcomingAppointments"
        );

    const appointments =
        getAppointments();

    /*
     * Ordena por data e horário.
     */
    appointments.sort((a, b) => {

        const dateA =
            `${a.date} ${a.time}`;

        const dateB =
            `${b.date} ${b.time}`;

        return dateA.localeCompare(dateB);

    });

    /*
     * Lista completa.
     */
    if (list) {

        if (appointments.length === 0) {

            list.innerHTML = `
                <div class="empty-state">
                    <div class="empty-icon">📅</div>
                    <h3>Nenhum agendamento encontrado</h3>
                    <p>
                        Você ainda não possui monitorias agendadas.
                    </p>
                </div>
            `;

        } else {

            list.innerHTML =
                appointments
                    .map(createAppointmentHTML)
                    .join("");

        }
    }

    /*
     * Próximas monitorias.
     */
    if (upcoming) {

        const upcomingAppointments =
            appointments.slice(0, 3);

        if (upcomingAppointments.length === 0) {

            upcoming.innerHTML = `
                <div class="empty-state">
                    <div class="empty-icon">📭</div>
                    <p>
                        Nenhuma monitoria agendada.
                    </p>
                </div>
            `;

        } else {

            upcoming.innerHTML =
                upcomingAppointments
                    .map(createAppointmentHTML)
                    .join("");

        }
    }

    setupCancelButtons();
}


function createAppointmentHTML(appointment) {

    const safeObservation =
        escapeHTML(
            appointment.observation || ""
        );

    const safeName =
        escapeHTML(
            appointment.studentName
        );

    const safeDiscipline =
        escapeHTML(
            appointment.discipline
        );

    return `
        <article class="appointment-card">

            <div class="appointment-info">

                <strong>
                    ${safeDiscipline}
                </strong>

                <span>
                    👤 ${safeName}
                </span>

                <span class="appointment-date">
                    📅 ${formatDate(appointment.date)}
                    às ${appointment.time}
                </span>

                ${
                    safeObservation
                        ? `<span>💬 ${safeObservation}</span>`
                        : ""
                }

            </div>

            <button
                class="btn btn-danger btn-small cancel-appointment"
                data-id="${appointment.id}"
            >
                Cancelar
            </button>

        </article>
    `;
}


/* ============================================================
   CANCELAMENTO
============================================================ */

let appointmentToCancel = null;


function setupCancelButtons() {

    const buttons =
        document.querySelectorAll(
            ".cancel-appointment"
        );

    buttons.forEach(button => {

        button.addEventListener("click", () => {

            appointmentToCancel =
                button.dataset.id;

            openCancelModal();

        });

    });
}


function setupModal() {

    const modal =
        document.getElementById("cancelModal");

    const closeModal =
        document.getElementById("closeModal");

    const cancelModalBtn =
        document.getElementById("cancelModalBtn");

    const confirmCancelBtn =
        document.getElementById("confirmCancelBtn");

    if (!modal) {
        return;
    }

    closeModal.addEventListener(
        "click",
        closeCancelModal
    );

    cancelModalBtn.addEventListener(
        "click",
        closeCancelModal
    );

    confirmCancelBtn.addEventListener(
        "click",
        confirmCancelAppointment
    );

    /*
     * Permite fechar clicando fora do modal.
     */
    modal.addEventListener("click", event => {

        if (event.target === modal) {
            closeCancelModal();
        }

    });

    /*
     * Permite fechar usando ESC.
     */
    document.addEventListener("keydown", event => {

        if (
            event.key === "Escape" &&
            !modal.classList.contains("hidden")
        ) {
            closeCancelModal();
        }

    });
}


function openCancelModal() {

    const modal =
        document.getElementById("cancelModal");

    if (!modal) {
        return;
    }

    modal.classList.remove("hidden");
}


function closeCancelModal() {

    const modal =
        document.getElementById("cancelModal");

    if (!modal) {
        return;
    }

    modal.classList.add("hidden");

    appointmentToCancel = null;
}


function confirmCancelAppointment() {

    if (!appointmentToCancel) {
        return;
    }

    const appointments =
        getAppointments();

    const filtered =
        appointments.filter(
            appointment =>
                appointment.id !==
                appointmentToCancel
        );

    saveAppointments(filtered);

    closeCancelModal();

    renderAppointments();

    updateDashboardStatistics();

    showToast(
        "Agendamento cancelado com sucesso.",
        "success"
    );
}


/* ============================================================
   ESTATÍSTICAS DO DASHBOARD
============================================================ */

function updateDashboardStatistics() {

    const appointments =
        getAppointments();

    const totalAgendamentos =
        document.getElementById(
            "totalAgendamentos"
        );

    const totalDisciplinas =
        document.getElementById(
            "totalDisciplinas"
        );

    const monitoriasRealizadas =
        document.getElementById(
            "monitoriasRealizadas"
        );

    if (totalAgendamentos) {

        totalAgendamentos.textContent =
            appointments.length;

    }

    if (totalDisciplinas) {

        const disciplines =
            new Set(
                appointments.map(
                    appointment =>
                        appointment.discipline
                )
            );

        totalDisciplinas.textContent =
            disciplines.size;

    }

    /*
     * Como é uma aplicação simulada,
     * consideramos inicialmente 0 realizadas.
     */
    if (monitoriasRealizadas) {

        monitoriasRealizadas.textContent =
            0;

    }
}


/* ============================================================
   VALIDAÇÕES
============================================================ */

function isValidEmail(email) {

    const regex =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return regex.test(email);
}


function showFieldError(field, message) {

    const input =
        document.getElementById(field);

    const error =
        document.getElementById(
            `${field}Error`
        );

    if (input) {
        input.classList.add("input-error");
    }

    if (error) {
        error.textContent = message;
    }
}


function clearFieldError(field) {

    const input =
        document.getElementById(field);

    const error =
        document.getElementById(
            `${field}Error`
        );

    if (input) {
        input.classList.remove(
            "input-error"
        );
    }

    if (error) {
        error.textContent = "";
    }
}


function clearAllLoginErrors() {

    clearFieldError("email");

    clearFieldError("password");

}


function showAppointmentError(
    field,
    message
) {

    const input =
        document.getElementById(field);

    const error =
        document.getElementById(
            `${getAppointmentErrorId(field)}`
        );

    if (input) {

        input.classList.add(
            "input-error"
        );

    }

    if (error) {

        error.textContent =
            message;

    }
}


function clearAppointmentError(field) {

    const input =
        document.getElementById(field);

    const errorId =
        getAppointmentErrorId(field);

    const error =
        document.getElementById(errorId);

    if (input) {

        input.classList.remove(
            "input-error"
        );

    }

    if (error) {

        error.textContent = "";

    }
}


function getAppointmentErrorId(field) {

    const map = {

        studentName:
            "studentNameError",

        discipline:
            "disciplineError",

        appointmentDate:
            "dateError",

        appointmentTime:
            "timeError"

    };

    return map[field];

}


function clearAllAppointmentErrors() {

    clearAppointmentError(
        "studentName"
    );

    clearAppointmentError(
        "discipline"
    );

    clearAppointmentError(
        "appointmentDate"
    );

    clearAppointmentError(
        "appointmentTime"
    );
}


/* ============================================================
   FEEDBACK
============================================================ */

function showFeedback(
    elementId,
    message,
    type
) {

    const element =
        document.getElementById(
            elementId
        );

    if (!element) {
        return;
    }

    element.textContent = message;

    element.className =
        `feedback ${type}`;

}


function showToast(
    message,
    type = "info"
) {

    const container =
        document.getElementById(
            "toastContainer"
        );

    if (!container) {
        return;
    }

    const toast =
        document.createElement("div");

    toast.className =
        `toast ${type}`;

    toast.textContent =
        message;

    container.appendChild(toast);

    setTimeout(() => {

        toast.style.opacity = "0";

        toast.style.transform =
            "translateX(100px)";

        setTimeout(() => {

            toast.remove();

        }, 300);

    }, 3000);
}


/* ============================================================
   SEGURANÇA BÁSICA DE HTML
============================================================ */

function escapeHTML(value) {

    const div =
        document.createElement("div");

    div.textContent =
        String(value);

    return div.innerHTML;
}


/* ============================================================
   ID DOS AGENDAMENTOS
============================================================ */

function generateId() {

    return (
        Date.now().toString(36) +
        Math.random()
            .toString(36)
            .substring(2, 8)
    );

}