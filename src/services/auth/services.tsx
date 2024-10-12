import { addData, retrieveDataByField } from "@/lib/firebase/service";
import bcrypt from "bcrypt";

export const signUp = async (
  userData: {
    email: string;
    fullname: string;
    phone: string;
    password: string;
    role?: string;
    createdAt?: Date;
    updatedAt?: Date;
  },
  callback: Function
) => {
  // mencari email yang diinputkan pada database
  const data = await retrieveDataByField("users", "email", userData.email);

  // mengecek jika email yang diinputkan ada di database
  if (data.length > 0) {
    callback(false);
  } else {
    // menambahkan role pada user
    if (!userData.role) {
      userData.role = "member";
    }

    // hashing password
    userData.password = await bcrypt.hash(userData.password, 10);

    userData.createdAt = new Date();
    userData.updatedAt = new Date();

    addData("users", userData, (result: boolean) => {
      callback(result);
    });
  }
};

export const signIn = async (email: string) => {
  // mencari email yang diinputkan pada database
  const data = await retrieveDataByField("users", "email", email);

  if (data) {
    return data[0];
  } else {
    return null;
  }
};

export async function loginWithGoogle(
  data: {
    email: string;
    role?: string;
    password?: string;
    createdAt?: Date;
    updatedAt?: Date;
  },
  callback: Function
) {
  // mencari email yang diinputkan pada database
  const user = await retrieveDataByField("users", "email", data.email);

  if (user.length > 0) {
    callback(user[0]);
  } else {
    data.role = "member";
    data.createdAt = new Date();
    data.updatedAt = new Date();
    data.password = "";

    addData("users", data, (result: boolean) => {
      if (result) {
        callback(data);
      }
    });
  }
}
