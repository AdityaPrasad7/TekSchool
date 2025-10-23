import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
// internal
import ErrMsg from '../common/err-msg';

type FormData = {
  name: string;
  email: string;
  phone:string;
  otp: string;
  program:string;
};

const schema = yup.object().shape({
  name: yup.string().required().label("Name"),
  email: yup.string().required().email().label("Email"),
  phone: yup.string()
    .matches(/^[0-9]{10}$/, "Phone Number must be exactly 10 digits") // Adjust as per your needs
    .required("Phone Number is required")
    .label("Phone Number"),
  otp: yup.string()
    .matches(/^[0-9]{6}$/, "OTP must be exactly 6 digits")
    .required("OTP is required")
    .label("OTP"),
  program: yup.string().required("Program selection is required"),
});

const RegisterForm = () => {
  // const [showPass, setShowPass] = useState<boolean>(false);
  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>({
    resolver: yupResolver(schema),
  });
  const onSubmit = handleSubmit((data) => {
    alert(JSON.stringify(data))
    reset()
  });
  return (
    <form onSubmit={onSubmit}>
      <div className="row">
              {/* Dropdown Field */}
      <div className="input-group-meta position-relative mb-25">
        <label>Program*</label>
        <select {...register("program")} className="form-select"
        style={{ fontSize: "1.2rem", padding: "10px", height: "50px",backgroundColor:"#F5F5F5" }}>
          <option value="web-kodr">Web TekSchool</option>
          <option value="ai-kodr">AI TekSchool</option>
        </select>
        <ErrMsg msg={errors.program?.message as string} />
      </div>
        <div className="col-12">
          <div className="input-group-meta position-relative mb-25">
            <label>Name*</label>
            <input type="text" {...register("name")} id='name' placeholder="Enter your name" />
            <ErrMsg msg={errors.name?.message as string} />
          </div>
        </div>
        <div className="col-12">
          <div className="input-group-meta position-relative mb-25">
            <label>Email*</label>
            <input type="email" {...register("email")} id='email' placeholder="Enter your email" />
            <ErrMsg msg={errors.email?.message as string} />
          </div>
        </div>
      <div className="col-12">
        <div className="input-group-meta position-relative mb-25">
          <label>Phone Number*</label>
          <div 
            className="d-flex flex-column" 
            style={{ gap: "10px", flexWrap: "wrap" }}
          >
            <input 
              type="tel" 
              {...register("phone")} 
              id="phone" 
              placeholder="Enter your phone number" 
            />
          </div>
          <ErrMsg msg={errors.phone?.message as string} />
        </div>
      </div>
      <div className="col-12">

    </div>
        {/* <div className="col-12">
          <div className="agreement-checkbox d-flex justify-content-between align-items-center">
            <div>
              <input type="checkbox" id="remember2" />
              <label htmlFor="remember2">By hitting the Sign up button, you agree to the <a href="#">Terms conditions</a> & <a href="#">Privacy Policy</a></label>
            </div>
          </div>
        </div> */}
        
        <div className="col-12">
          <button type='submit' className="btn-four w-100 tran3s d-block mt-20">Register</button>
        </div>
      </div>
    </form>
  );
};

export default RegisterForm;