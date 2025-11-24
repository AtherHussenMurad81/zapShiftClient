import React from "react";
import { useForm } from "react-hook-form";
import useAuth from "../../Hooks/useAuth";
import { Link, Navigate, useLocation, useNavigate } from "react-router";
import SocialLogIn from "./SocialLogIn";
import axios from "axios";

const Register = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const { regusterUser, updateUserProfle } = useAuth();

  const location = useLocation();
  const navigate = useNavigate();
  const handleRegistation = (data) => {
    console.log("After register", data.photo[0]);
    regusterUser(data.email, data.password)
      .then((result) => {
        console.log(result.user);
        const profileImage = data.photo[0];

        // store the image and get the photo url

        const formData = new FormData();
        formData.append("image", profileImage);
        const image_API_URL = `https://api.imgbb.com/1/upload?key=${
          import.meta.env.VITE_image_host
        }`;
        axios.post(image_API_URL, formData).then((res) => {
          console.log("image uplopad", res.data.data.url);

          // update user profile

          const userProfile = {
            displayName: data.name,
            photoURL: res.data.data.url,
          };
          updateUserProfle(userProfile)
            .then(() => {
              console.log("user Profile updated");
              navigate(location.state || "/");
            })
            .catch((err) => console.log(err));
        });
      })
      .catch((errors) => console.log(errors));
  };

  return (
    <div className="text-center pb-8">
      <form onSubmit={handleSubmit(handleRegistation)}>
        <h3 className="text-3xl text-center">Welcome Back</h3>
        <p className="text-center">Please Login</p>
        <fieldset className="fieldset">
          <label className="label">Name</label>
          <input
            type="name"
            {...register("name", { required: true })}
            className="input"
            placeholder="name"
          />
          {errors.name?.type === "required" && (
            <p className="text-red-500">Name is required</p>
          )}
          <label className="label">Image</label>
          {/* <input type="file" className="file-input" /> */}
          <input
            type="file"
            {...register("photo", { required: true })}
            className="file-input"
            placeholder="Your photo"
          />
          {errors.name?.type === "required" && (
            <p className="text-red-500">Name is required</p>
          )}
          <label className="label">Email</label>
          <input
            type="email"
            {...register("email", { required: true })}
            className="input"
            placeholder="Email"
          />
          {errors.email?.type === "required" && (
            <p className="text-red-500">Email is requared</p>
          )}
          {/* password */}
          <label className="label">Password</label>
          <input
            type="password"
            {...register("password", {
              required: true,
              minLength: 6,
              pattern:
                /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&^#_+=-]).+$/,
            })}
            className="input"
            placeholder="Password"
          />
          {errors.password?.type === "minLength" && (
            <p className="text-red-500">Password must me 6 ch</p>
          )}
          {errors.password?.type === "pattern" && (
            <p className="text-red-500">
              Password must have at least one upperCase and one lowerCase and
              one sunber and one special ch
            </p>
          )}
          <div>
            <a className="link link-hover">Forgot password?</a>
          </div>
          <button className="btn btn-neutral mt-4">Register</button>
        </fieldset>
        <p>
          Already Have an Account{" "}
          <Link
            state={location?.state}
            className="text-blue-800 underline"
            to="/login"
          >
            Login
          </Link>{" "}
        </p>
      </form>
      <SocialLogIn></SocialLogIn>
    </div>
  );
};

export default Register;
