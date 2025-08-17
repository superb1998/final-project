import React from 'react'

const Login = () => {
  return (
    <div>
         {/* <!-- Button trigger modal --> */}
         <button type="button" className="btn btn-outline-primary ms-auto" data-bs-toggle="modal" data-bs-target="#loginModal">
               <span className="fa fa-sign-in me-1"></span> Login
         </button>

            {/* <!-- Modal --> */}
            <div className="modal fade" id="loginModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
                <div className="modal-dialog">
                    <div className="modal-content" style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.15)', borderRadius: '16px' }}>
                        <div className="modal-header" style={{ background: 'linear-gradient(90deg, #007bff 0%, #00c6ff 100%)', color: '#fff', borderTopLeftRadius: '16px', borderTopRightRadius: '16px' }}>
                            <h5 className="modal-title" id="exampleModalLabel">Login</h5>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div className="modal-body" style={{ background: '#f8f9fa' }}>
                            <button className="btn w-100 mb-3" style={{ background: '#db4437', color: '#fff' }}>
                               <span className="fa fa-google me-2"></span> Sign in With Google
                            </button>
                            <button className="btn w-100 mb-4" style={{ background: '#1877f3', color: '#fff' }}>
                               <span className="fa fa-facebook me-2"></span> Sign in With Facebook
                            </button>
                            <form>
                                <div className="mb-3">
                                    <label htmlFor="exampleInputEmail1" className="form-label">Email address</label>
                                    <input type="email" className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp"/>
                                    <div id="emailHelp" className="form-text">We'll never share your email with anyone else.</div>
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="exampleInputPassword1" className="form-label">Password</label>
                                    <input type="password" className="form-control" id="exampleInputPassword1"/>
                                </div>
                                <div className="mb-3 form-check">
                                    <input type="checkbox" className="form-check-input" id="exampleCheck1"/>
                                    <label className="form-check-label" htmlFor="exampleCheck1">Check me out</label>
                                </div>
                                <button type="submit" className="btn btn-primary w-100 mt-4">Submit</button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
    </div>
  )
}

export default Login