import React, { use, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../provider/AuthProvider";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Register = () => {
  const { createUser, setUser, updateUser } = use(AuthContext);
  const [nameError, setNameError] = useState();
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    const form = e.target;

    const name = form.name.value;
    if (name.length < 5) {
      setNameError("Name should be more than 5 character");
      return;
    } else {
      setNameError("");
    }

    const photo = form.photo.value;
    const email = form.email.value;
    const password = form.password.value;

    createUser(email, password)
      .then((result) => {
        const user = result.user;
        updateUser({ displayName: name, photoURL: photo })
          .then(() => {
            setUser({ ...user, displayName: name, photoURL: photo });
            navigate("/");
          })
          .catch((error) => {
            setUser(user);
            alert(error);
          });

        toast.success("🎉 Register successful!", {
          position: "top-right",
          autoClose: 2000,
          theme: "colored",
        });

        form.reset(); // ✅ This now works because 'form' is defined
      })
      .catch((error) => {
        const errorMessage = error.message;
        alert(errorMessage);
      });
  };

  return (
    <div className="flex justify-center min-h-screen items-center">
      <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
        <h2 className="font-bold flex justify-center pt-5 text-2xl">
          Register your account
        </h2>
        <form onSubmit={handleRegister} className="card-body ">
          <fieldset className="fieldset">
            <label className="label font-semibold">Name</label>
            <input
              name="name"
              type="Name"
              className="input"
              placeholder="Name"
            />
            {nameError && (
              <p className="text-xs text-error">
                Name should be more than 5 character
              </p>
            )}
            <label className="label font-semibold">Photo URL</label>
            <input
              name="photo"
              type="url"
              className="input"
              placeholder="Enter Photo URL"
            />
            <label className="label font-semibold">Email</label>
            <input
              name="email"
              type="email"
              className="input"
              placeholder="Email"
            />
            <label className="label font-semibold">Password</label>
            <input
              name="password"
              type="password"
              className="input"
              placeholder="Password"
            />
            <div className="flex gap-2 py-2">
              <input
                type="checkbox"
                className=""
                placeholder="Accept Term & Conditions"
              />{" "}
              <span>Accept Term & Conditions </span>
            </div>
            <button type="submit" className="btn btn-neutral mt-4">
              Register
            </button>
            <div>
              <p className="font-semibold text-accent py-5">
                Already Have an Account ?{" "}
                <Link className="underline text-secondary" to="/auth/login">
                  Login
                </Link>
              </p>
            </div>
          </fieldset>
        </form>
      </div>
    </div>
  );
};

export default Register;
