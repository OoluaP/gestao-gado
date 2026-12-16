// Dados do projeto Supabase (Project Settings → API Keys). A chave "publishable" é pública por natureza;
// quem pode ler e gravar é controlado pelo banco (Administrador edita, Visitante só olha).
window.GADO_CONFIG = {
  supabaseUrl: "COLE_AQUI_O_PROJECT_URL",
  supabaseAnonKey: "COLE_AQUI_A_PUBLISHABLE_KEY",
  usuarios: { admin: "paulo@gestaogado.app", visitante: "visitante@gestaogado.app" }
};
