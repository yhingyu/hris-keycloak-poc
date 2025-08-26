import keycloak from "../keycloak";

export default function LoginPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
      <h1 className="text-2xl font-bold mb-4">HRIS Login</h1>
      <button
        onClick={() => keycloak.login()}
        className="px-6 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700"
      >
        Login with Keycloak
      </button>
    </div>
  );
}
