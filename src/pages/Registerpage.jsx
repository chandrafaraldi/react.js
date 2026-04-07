import { useState } from "react";
import { Form, Button } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import AutCard from "../components/AutCard";
import axios from "axios";
import Swal from "sweetalert2";

const RegisterPage = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: "",
        password_confirmation: "",
    });
    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post("http://localhost:8000/api/register", formData);
            const successMsg = response.data.success;
            Swal.fire({
                icon: "success",
                title: "Register success",
                text: "Register success",
                timer: 2000,
                showConfirmButton: false
            });
            navigate("/login");
        } catch (error) {
            if (error.response && error.response.status === 422) {
                setErrors(error.response.data.errors);
            } else {
                const errorMsg = error.response?.data?.message || "Internal Server Error";
                Swal.fire({
                    icon: "error",
                    title: "Register failed",
                    text: errorMsg,
                    timer: 2000,
                    showConfirmButton: false
                });
            }
        }
    };
    return (
        <AutCard title="Register Form">
            <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3" controlId="formBasicUsername">
                    <Form.Label>Username</Form.Label>
                    <Form.Control isInvalid={!!errors?.name} name="name" type="text" placeholder="Enter username" onChange={handleChange} />
                    <Form.Control.Feedback type="invalid">{errors?.name && errors.name[0]}</Form.Control.Feedback>
                </Form.Group>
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
                <Form.Group className="mb-3" controlId="formBasicPassword">
                    <Form.Label> Password Confirmation</Form.Label>
                    <Form.Control isInvalid={!!errors?.password_confirmation} name="password_confirmation" type="password" placeholder="Password" onChange={handleChange} />
                    <Form.Control.Feedback type="invalid">{errors?.password_confirmation && errors.password_confirmation[0]}</Form.Control.Feedback>
                </Form.Group>
                <Button variant="primary" className="w-100" type="submit">
                    Register
                </Button>
            </Form>
        </AutCard>
    );
}

export default RegisterPage;    