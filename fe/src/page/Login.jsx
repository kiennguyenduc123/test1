import { useContext } from "react";
import {Link , useNavigate} from "react-router-dom";
import {LockOutlined, UserOutlined} from '@ant-design/icons'
import { Button, Checkbox, Form, Input, message } from 'antd';
import { AuthContext } from "../Context/AuthContext";
import axiosInstance from "../service/index";
const Login = () => {
    const navigate = useNavigate();
    const { login } = useContext(AuthContext);

    const onFinish = async (values) => {
        const {email, password} = values;
        try {
            const response = await axiosInstance.post("/user/login", {
                email,
                password
            });

            console.log("Login response:", response.data);


            if(response.status === 200) {
                const {user, token, refreshToken,userProgress} = response.data;

                login(user, token, refreshToken, userProgress);
                // window.location.reload();
            }else {
                console.error("Login failed" , response.data.message);
                message.error("Login failed. Please check your creditals");
            }
        }catch(error) {
            console.error("Login error:", error);
            message.error("Error logging in. Please try again.");
        }
    }

     const onFinishFailed = (errorInfo) => {
        console.log("Failed:", errorInfo);
    };

    return (
        <>
            <div className="flex items-center justify-center h-screen bg-[#F0F4F8]">
                <div className="bg-white shadow-xl rounded-lg p-10 w-[450px]">

                    <div className="w-auto h-auto p-2 mb-6">
                        <h1 className="text-2xl font-bold text-[#58CC20]">Log in to Duolingo</h1>
                    </div>

                    <Form
                        name="login"
                        initialValues={{ remember: true }}
                        variant="filled"
                        layout="vertical"
                        autoComplete="off"
                        onFinish={onFinish}
                        onFinishFailed={onFinishFailed}
                    >
                        <Form.Item
                            label={<span className="text-gray-700 font-semibold">Email</span>}
                            name="email"
                            rules={[{ required: true, message: 'Please input your email!' }]}
                        >
                            <Input
                                prefix={<UserOutlined />}
                                className="rounded-lg py-2"
                                placeholder="Enter your email"
                            />
                        </Form.Item>

                        <Form.Item
                            label={<span className="text-gray-700 font-semibold">Password</span>}
                            name="password"
                            rules={[{ required: true, message: 'Please input your password!' }]}
                        >
                            <Input.Password
                                prefix={<LockOutlined />}
                                className="rounded-lg py-2"
                                placeholder="Enter your password"
                            />
                        </Form.Item>

                        <Form.Item name="remember" valuePropName="checked" className="mb-4">
                            <Checkbox className="text-gray-600">Remember me</Checkbox>
                        </Form.Item>
                        
                        <Form.Item>
                            <Button 
                                type="primary"
                                htmlType="submit"
                                className="w-full rounded-lg text-lg h-12 font-bold"
                                style={{
                                    backgroundColor: "#58CC02",
                                    borderColor: "#58CC02",
                                 }}
                            >
                                Login
                            </Button>
                        </Form.Item>

                        <div className="text-center mt-4">
                            <span className="text-gray-700">Don't have an account? {" "}
                                <Link to="/auth/register" className="text-[#1CB0F6] font-semibold hover:underline">
                                Sign up
                                </Link>
                            </span>
                        </div>
                    </Form>
                    
                </div>
            </div>
        </>
    )
}

export default Login;