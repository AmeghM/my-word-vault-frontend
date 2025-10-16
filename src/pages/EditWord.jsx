import React, { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getWordAPI, updateWordAPI } from "../service/allAPI";
import { toast } from "react-toastify";

function EditWord() {
  const { wordId } = useParams();
  const navigate = useNavigate();

  const status = [
    { value: "New", label: "New" },
    { value: "Learned", label: "Learned" },
    { value: "Review", label: "Reviewing" },
  ];

  const [wordData, setWordData] = useState({
    word: "",
    definition: "",
    example: "",
    stat: "New",
    notes: "",
  });

  const getEditWord = async () => {
    try {
      const result = await getWordAPI(wordId);
      console.log(result);
      setWordData(result.data);
    } catch (err) {
      console.log(err);
    }
  };
  useEffect(() => {
    if (wordId) {
      getEditWord();
    }
  }, []);

  const onSave = async () => {
    const { word, definition, example, stat } = wordData;
    if (!word || !definition || !example || !stat) {
      toast.warn("Please fill all fields");
      return;
    }
    try {
      const res = await updateWordAPI(wordId, wordData);
      console.log(res);
      toast.success("Word Updated", {
        position: "top-right",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored",
      });
      setTimeout(() => navigate("/dash"), 500);
    } catch (err) {
      console.log(err);
    }
  };

  const clearInput = () => {
    setWordData({
      word: "",
      definition: "",
      example: "",
      stat: "New",
      notes: "",
    });
  };
  return (
    <>
      <section>
        <div className="flex items-center flex-col justify-center p-8 rounded-lg shadow-lg w-full max-w-[100%]">
          <div className="w-full max-w-[60ch] mx-auto mb-4">
            <TextField
              fullWidth
              label="Add the word"
              color="success"
              name="word"
              value={wordData.word}
              onChange={(e) =>
                setWordData((prev) => ({ ...prev, word: e.target.value }))
              }
            />
          </div>
          <div className="w-full max-w-[60ch] mx-auto mb-4">
            <TextField
              fullWidth
              label="Definition"
              color="success"
              multiline
              rows={2}
              name="definition"
              value={wordData.definition}
              onChange={(e) =>
                setWordData((prev) => ({ ...prev, definition: e.target.value }))
              }
            />
          </div>
          <div className="w-full max-w-[60ch] mx-auto mb-4">
            <TextField
              fullWidth
              label="Example"
              color="success"
              multiline
              rows={2}
              name="example"
              value={wordData.example}
              onChange={(e) =>
                setWordData((prev) => ({ ...prev, example: e.target.value }))
              }
            />
          </div>
          <div className="w-full max-w-[60ch] mx-auto mb-4">
            <TextField
              fullWidth
              select
              label="Select"
              name="stat"
              value={wordData.stat}
              onChange={(e) =>
                setWordData((prev) => ({ ...prev, stat: e.target.value }))
              }
              helperText="Please select the status"
            >
              {status.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </TextField>
          </div>
          <div className="w-full max-w-[60ch] mx-auto mb-4">
            <TextField
              fullWidth
              label="Notes (optional)"
              color="success"
              multiline
              rows={2}
              name="notes"
              value={wordData.notes}
              onChange={(e) =>
                setWordData((prev) => ({ ...prev, notes: e.target.value }))
              }
            />
          </div>
          <button
            className="bg-green-400 w-full sm:w-[40ch] md:w-[50ch] lg:w-[60ch] px-6 py-2 rounded-lg cursor-pointer shadow hover:bg-green-500 hover:text-white"
            onClick={onSave}
          >
            Save
          </button>
          <button
            className="bg-red-400 w-full sm:w-[40ch] md:w-[50ch] lg:w-[60ch] px-6 py-2 rounded-lg cursor-pointer shadow hover:bg-red-500 hover:text-white mt-4"
            onClick={clearInput}
          >
            Clear All
          </button>
          <Link to="/dash">
            <button className="mt-4 px-4 py-2 bg-gray-400 text-white rounded-lg cursor-pointer">
              Back
            </button>
          </Link>
        </div>
      </section>
    </>
  );
}

export default EditWord;
