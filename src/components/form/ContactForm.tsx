"use client";
import React from "react";
// import Heading from "../common/Heading";
import Button from "../common/Button";
import SelectField from "../ui/SelectField";
import MessageField from "../ui/MessageField";
import InputField from "../ui/InputField";
import SaveAndCancel from "../common/SaveAndCancel";

const ContactForm = () => {
  return (
    <div className="bg-[#121417]/10 space-y-4 rounded-[20px] px-[1.5rem] py-[1.5rem] lg:p-[3.5rem]">

       <div className="space-y-2">
        <h3>Contact Us</h3>
        <p>Have an idea, a project, or a business challenge in mind? </p>
      </div>
      <div className="grid pt-4 grid-cols-1 lg:grid-cols-2 gap-[1rem]">
        <InputField label="Name" placeholder="Enter your name" />
        <InputField label="Phone" placeholder="Enter your phone number" />
        <InputField label="Email" placeholder="Enter your email" />
        <SelectField
         label="Subject" placeholder="Enter your subject" />
      </div>
      <MessageField label="Message" placeholder="Enter your message" />
      {/* <Button
        name="Send Message"
        className="mt-[2rem] flex justify-center text-center w-full"
        buttonWidth="full"
      /> */}
       <div className="mt-5 flex justify-end border-t border-black/10 pt-6">
            <button
              type="submit"
              // disabled={isSubmitting}
              className="rounded-full w-full cursor-pointer bg-black px-8 py-3 font-semibold text-white transition hover:bg-[#0069FF] disabled:cursor-not-allowed disabled:opacity-50"
            >
              Send Enquiry
              {/* {isSubmitting ? "Sending..." : "Send Enquiry"} */}
            </button>
          </div>    </div>
  );
};

export default ContactForm;
