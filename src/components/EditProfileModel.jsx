import React, { useState, useRef, useCallback, useEffect } from 'react';
import { IoIosCloseCircle } from "react-icons/io";
import { RiEdit2Fill } from "react-icons/ri";
import useHttpRequest from '../hooks/useHttpRequest';
import { updateAvatar } from '../api';
import { useAuth } from '../shared/AuthProvider';


const EditProfileModel = ({ userData, onClose, onSave }) => {
    const {data,fetchData} = useHttpRequest();
    const {setUser} = useAuth();

    const [formData, setFormData] = useState({
        // avatar: userData.avatar,
        name: userData.name,
        mobile: userData.mobile,
        email: userData.email
    });
    const [isOpen, setIsOpen] = useState(true);
   const uploadcta = useRef(null);

    const handleChange = (e) => {
        const { name, value } = e.target;
        // Validation for mobile number: only digits and max length 10
        if (name === 'mobile') {
            const isNumeric = /^\d*$/.test(value);
            if (isNumeric && value.length <= 10) {
                setFormData((prevData) => ({
                    ...prevData,
                    [name]: value
                }));
            }
        } else {
            setFormData((prevData) => ({
                ...prevData,
                [name]: value
            }));
        }
    };
    const handleFile = () => {
        uploadcta.current.click();
    }
    
//  const handleImageChange = async (e) => {
//         const file = e.target.files[0];
//         if (file) {
         
//                 try {
//                     const newData = new FormData();
//                     newData.append("file", {
//                         name: file.name || file.name.split('/').pop(),
//                         type: file.type,
//                         uri: file.uri || URL.createObjectURL(file),
//                     });
    
//                     const res_upload = await updateAvatar(userData.accessToken, newData);
//                     console.log(newData);
//                     // addLoggedInUserAction(res_upload.data.data[0], true);
//                 } catch (error) {
//                     console.log(error);
//                 }
//             };
//     };
   
    const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (file) {
        try {
            const newData = new FormData();
            newData.append("file", file); // Append the file directly

            const res_upload = await updateAvatar(userData.accessToken, newData);
            console.log(res_upload.data); // Log response data for debugging
            setUser({...userData,...res_upload.data.data[0]})
            // Optionally, handle the response data here
            // addLoggedInUserAction(res_upload.data.data[0], true);
        } catch (error) {
            console.error(error); // Use console.error for errors
        }
    }
};


    const handleSubmit = async (e) => {
        e.preventDefault();
     
        // ===================== Implement the logic to update user data =====================
        if(data == null){
            await fetchData('/api/v1/users/update-account', 'PATCH',{userData:formData});
            console.log('Updated data:', formData);
        }
       
    };

    useEffect(()=>{
        if(data){
            console.log('Form data is:', formData);
            onSave({...userData,...formData});
        }
    },[data])

    const closeModal = () => {
        setIsOpen(false);
        setTimeout(() => onClose(), 300); // Adjust timing to match animation duration
    };
   
    return (
        <>
            {isOpen && (
                <div className="modal-overlay fixed inset-0 flex items-center justify-center z-50">
                    <div className="modal-content bg-white rounded-lg overflow-hidden w-80 md:w-96">
                        <div className="relative p-5">
                            <button
                                className="absolute top-4 right-0 mt-2 mr-2 p-1 rounded-full"
                                onClick={closeModal}
                            >
                               <IoIosCloseCircle className='text-[30px] text-[#9f2d2d]' />
                            </button>
                            <form onSubmit={handleSubmit} className="p-4">
                                <div className="mb-4">
                                    <label className="block text-sm font-medium text-gray-700">
                                        Profile Image
                                    </label>
                                    {userData.avatar && (
                                        <div className="h-48 w-48 relative hover:bg-gray-200 bg-gray-100 rounded-full overflow-hidden ml-auto mr-auto">
                                        <div className="h-40 w-40 hover:bg-gray-200 bg-gray-300 rounded-full overflow-hidden ml-auto mr-auto mt-4 mb-4 p-4">
                                            <img
                                                src={userData.avatar}
                                                alt="Preview"
                                                className="w-full h-full object-cover rounded-full"
                                            />
                                        </div>
                                        <span onClick={handleFile} className='absolute bottom-6 bg-white right-8 w-8 h-8 rounded-full flex items-center justify-center cursor-pointer hover:bg-[#9f2d2d] hover:text-white'><RiEdit2Fill />
                                        </span> 
                                        </div>
                                    )}
                                    <input
                                        type="file"
                                        name="image"
                                        onChange={handleImageChange}
                                        className="mt-2 hidden"
                                        ref={uploadcta}
                                    />
                                </div>
                                <div className="mb-4">
                                    <label className="block text-sm font-medium text-gray-700">
                                        Name
                                    </label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="w-full px-3 py-2 border rounded-md focus:outline-none focus:border-blue-500"
                                    />
                                </div>
                                <div className="mb-4">
                                    <label className="block text-sm font-medium text-gray-700">
                                        Mobile
                                    </label>
                                    <input
                                        // pattern="[0-9]{2}-[0-9]{3}-[0-9]{3}-[0-9]{2}"
                                        type="tel"
                                        name="mobile"
                                        value={formData.mobile}
                                        onChange={handleChange}
                                        className="w-full px-3 py-2 border rounded-md focus:outline-none focus:border-blue-500"
                                    />
                                </div>
                                <div className="mb-4">
                                    <label className="block text-sm font-medium text-gray-700">
                                        Email
                                    </label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="w-full px-3 py-2 border rounded-md focus:outline-none focus:border-blue-500"
                                    />
                                </div>
                                <button
                                    type="submit"
                                    className="w-full bg-[#e74c3c] text-white py-2 px-4 rounded-md hover:bg-[#91372c] transition-colors duration-300"
                                >
                                    Save
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            )}
            {isOpen && (
                <div
                    className="modal-overlay fixed inset-0 bg-black opacity-25"
                    onClick={closeModal}
                ></div>
            )}
        </>
    );
};

export default EditProfileModel;
