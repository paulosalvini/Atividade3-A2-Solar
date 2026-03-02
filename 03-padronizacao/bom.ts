class UserController {
  private userId: number;

  constructor(userId: number) {
    this.userId = userId;
  }

  public getUserData(): void {
    const userName = "João Silva";
    const userEmail = "joao@email.com";

    console.log(`ID: ${this.userId}, Nome: ${userName}, Email: ${userEmail}`);
  }
}

const userController = new UserController(1);
userController.getUserData();