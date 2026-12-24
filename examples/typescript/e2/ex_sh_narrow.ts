type Session = { user: string | null };

const session: Session = { user: "ada" };

function logout(): void {
  session.user = null;
}

if (session.user !== null) {
  logout();
  try {
    console.log(session.user.toUpperCase());
  } catch (error) {
    console.log(String(error));
  }
}
