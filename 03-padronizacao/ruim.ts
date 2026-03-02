class usuario_controller {
    private ID_USUARIO: number;

    constructor(id: number) {
        this.ID_USUARIO = id;
    }

    ObterDados() {
        const user_name = "João Silva";
        const UserEmail = "joao@email.com";
        
        console.log(user_name, UserEmail);
    }
}

const obj = new usuario_controller(1);
obj.ObterDados();