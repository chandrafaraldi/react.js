import React, { useState } from "react";
import { Form, Button } from "react-bootstrap";
import AutCard from "../components/AutCard";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";

const LoginPage = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });
    const [errors, setErrors] = useState({});
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };
    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post("http://localhost:8000/api/login", formData);
            const successMsg = response.data.success;
            Swal.fire({
                icon: "success",
                title: "Login success",
                text: "Login success",
                timer: 2000,
                showConfirmButton: false
            });
            navigate("/dashboard");
        } catch (error) {
            if (error.response && error.response.status === 422) {
                setErrors(error.response.data.errors);
            } else if (error.response.status === 401){
                const errorMsg = error.response?.data?.message || "Internal Server Error";
                Swal.fire({
                    icon: "warning ",
                    title: "Login failed",
                    text: errorMsg,
                    timer: 2000,
                    showConfirmButton: false
                });
            }
        }
    };
    return (
        <AutCard title="Login Form">
            <Form onSubmit={handleLogin}>
                <Form.Group className="mb-3" controlId="formBasicEmail">
                    <Form.Label>Email address</Form.Label>
                    <Form.Control isInvalid={!!errors?.email} name="email" type="email" placeholder="Enter email" onChange={handleChange} />
                    <Form.Control.Feedback type="invalid">{errors?.email && errors.email[0]}</Form.Control.Feedback>
                </Form.Group>

                <Form.Group className="mb-3" controlId="formBasicPassword">
                    <Form.Label>Password</Form.Label>
                    <Form.Control isInvalid={!!errors?.password} name="password" type="password" placeholder="Password" onChange={handleChange} />
                    <Form.Control.Feedback type="invalid">{errors?.password && errors.password[0]}</Form.Control.Feedback>
                </Form.Group>
                <Button variant="primary" className="w-100" type="submit">
                    Login
                </Button>
                <div className="text-center mt-3">
                    <p>Don't have an account? <Link to="/register">Register</Link></p>
                </div>
            </Form>
        </AutCard>
    );
}

export default LoginPage;