import keycloak from "../keycloak";

export default function Dashboard() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <p>Welcome, {keycloak.tokenParsed?.preferred_username}</p>
      <button
        onClick={() => keycloak.logout({ redirectUri: window.location.origin })}
        className="mt-4 px-4 py-2 bg-red-500 text-white rounded"
      >
        Logout
      </button>
    </div>
  );
}
