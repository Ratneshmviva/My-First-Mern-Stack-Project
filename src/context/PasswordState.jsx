import React from 'react'
import { useState } from 'react'
import PasswordContext from './PasswordContext';

const PasswordState = (props) => {

    const [readData, setReadData] = useState([]);
    const [formData, setFormData] = useState({ emailId: "", password: "", websiteName: "" });
    const [isUpdate, setIsUpdate] = useState(false);
    const [Id, setId] = useState("");
    const BACKENDURL = "http://localhost:5000";

    const handleReadForm = async () => {
        try {
            const response = await fetch(`${BACKENDURL}/readForm`, {
                method: "GET",
                headers: { "Content-Type": "application/json" }
            })

            const data = await response.json();


            if (response.ok) {
                setReadData(data.formReaddata);
            }
            else {
                console.log("failed to fetch data")
            }
        } catch (error) {
            console.log(error)

        }
    }

    const handleSubmitForm = async () => {
        try {
            const response = await fetch(`${BACKENDURL}/createForm`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ formData })
            })

            const data = await response.json();

            if (response.ok) {
                console.log("Form Data saved successfully");
                await handleReadForm();
            } else {
                console.log("Form data failed to saved");
            }

        } catch (error) {
            console.log("Error while save a form data")

        }
    }

    const handleUpdateForm = async () => {
        try {
            const response = await fetch(`${BACKENDURL}/updateForm/${Id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ formData })
            })

            const data = await response.json();
            if (response.ok) {
                console.log(data)
                console.log("Form Updated Successfully");
                await handleReadForm();
                setFormData({ emailId: "", password: "", websiteName: "" });
            }
            else {
                console.log("Failed to update")
            }
        } catch (error) {
            console.log(error)

        }
    }

    const handleDeleteForm = async (id) => {
        if (!window.confirm("Are you want to delete this password")) {
            return;
        }
        try {
            const response = await fetch(`${BACKENDURL}/deletePassword/${id}`, {
                method: "DELETE",
                headers: { "Content-Type": "application.json" }
            })

            const data = await response.json();

            if (response.ok) {
                console.log("password delete successfully");
                await handleReadForm();
            }

            else {
                console.log("Failed to Delete Password");
            }
        } catch (error) {
            console.log(error)

        }
    }

    return (
        <PasswordContext.Provider value={{ BACKENDURL, handleReadForm, readData,setIsUpdate,setId, setReadData,setFormData,handleDeleteForm,handleSubmitForm,handleUpdateForm ,formData,isUpdate}}>
            {props.children}
        </PasswordContext.Provider>
    )
}

export default PasswordState