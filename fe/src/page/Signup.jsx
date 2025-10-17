import {Link , useNavigate} from 'react-router-dom';
import {LockOutlined, UserOutlined ,GoogleOutlined, FacebookFilled,} from '@ant-design/icons'
import { Button, Checkbox, Form, Input, InputNumber,message } from 'antd';
import axiosInstance from '../service';

const SignUp = () => {

    const navigate = useNavigate();

    const onFinish = async (values) => {
        let formData = {...values};
        try {
            const response = await axiosInstance.post("/user/register", formData);
            if(response.status === 200 || response.status === 201) {
                localStorage.setItem("userData", JSON.stringify(response.data.user));
                message.success("Account created success");
                navigate("/auth/login");
            } else {
                message.error("Signup failed. Please try again.");
            }

        }catch(error) {
            console.error("Error during signup:", error.response?.data || error.message);
            message.error(
                "Error creating account. Please check your inputs or try again later."
            );
        }
    }

     const onFinishFailed = (errorInfo) => {
    console.log("Failed:", errorInfo);
  };


    return (
       <>
       <div className='flex items-center justify-center min-h-screen bg-[#F0F4F8]'>
            <div className='bg-white shadow-lg border rounded-2xl p-8 max-w-md'>
                <h1 className='text-3xl font-bold text-center text-gray-800 mb-2'>Sign up </h1>
                {/* <p className='text-gray-500 flex-g text-center mb-6 text-sm'>It only takes a few minutes</p> */}

                <Form
                    name='signup'
                    layout='vertical'
                    onFinish={onFinish}
                    onFinishFailed={onFinishFailed}
                    autoComplete='off'
                >

                    <Form.Item
                        label={<span className='text-gray-700 font-semibold'>Username</span>}
                        name="username"
                        rules={[{required:true, message: 'Please input your username!'}]}
                    >
                        <Input
                            size='large'
                            prefix={<UserOutlined className='text-gray-400'/>}
                            className='rounded-lg'
                            placeholder='Enter your username'
                        >
                        </Input>
                    </Form.Item>

                    <Form.Item
                        label={<span className='text-gray-700 font-semibold'>Email</span>}
                        name="email"
                        rules={[{required:true, message: 'Please input your email!'}]}
                    >
                        <Input
                            size='large'
                            prefix={<UserOutlined className='text-gray-400'/>}
                            className='rounded-lg'
                            placeholder='Enter your email'
                        >
                        </Input>
                    </Form.Item>
                        
                    <Form.Item
                        label={<span className='text-gray-700 font-semibold'>Password</span>}
                        name='password'
                        rules={[{required:true, message: 'Please input your password!'}]}
                    >
                        <Input.Password
                            size='large'
                            prefix={<LockOutlined className='text-gray-400'/>}
                            className='rounded-lg'
                            placeholder='Enter your password'
                        />
                    </Form.Item>

                    <Form.Item
                        label={<span className='text-gray-700 font-semibold'>Age</span>}
                        name='age'
                        rules={[{required:true, message: 'Please input your age!'}]}
                    >
                        <InputNumber
                            size='large'
                            min={1}
                            className='w-full rounded-lg'
                            placeholder='Enter your age'
                        />
                    </Form.Item>

                    <Form.Item>
                        <Button
                            type='primary'
                            htmlType='submit'
                            size="large"
                            className="w-full bg-[#58cc02] hover:bg-green-600 border-none rounded-full font-bold"
                        >
                            Sign up
                        </Button>
                    </Form.Item>

                       <div className="text-center mt-4">
                        <span className="text-gray-700">Already have an account? {" "}
                            <Link to="/auth/login" className="text-[#1CB0F6] font-semibold hover:underline">
                                Login here 
                            </Link>
                        </span>
                        </div>
                </Form>

            <div className="space-y-3 mb-6">
                <Button
                    size="large"
                    className="w-full rounded-full font-semibold border border-gray-300 flex items-center justify-center"
                    con={<GoogleOutlined style={{ fontSize: "20px", color: "#DB4437" }} />}
                > 
                Continue with Google
                </Button>
                <Button
                    size="large"
                    className="w-full rounded-full font-semibold bg-[#1877F2] text-white hover:bg-[#165dbe] flex items-center justify-center"
                    icon={<FacebookFilled style={{ fontSize: "20px", color: "white" }} />}
                >
            Continue with Facebook
                </Button>

            </div>

            </div>
       </div>
       </>
    )
}

export default SignUp;