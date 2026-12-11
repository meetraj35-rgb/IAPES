import supabase from "./supabase";

async function testConnection() {
  const { data, error } = await supabase
    .from("connection_test")
    .select("*");

  if (error) {
    console.error("Database Connection Failed:", error);
  } else {
    console.log("Database Connected Successfully");
    console.log(data);
  }
}

testConnection();