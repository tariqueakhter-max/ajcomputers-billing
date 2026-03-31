import { supabase } from "../../lib/supabase";

export default function PortalChangePassword() {
  async function changePassword() {
    alert("Feature coming soon");
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>Change Password</h2>
      <button onClick={changePassword}>Update</button>
    </div>
  );
}