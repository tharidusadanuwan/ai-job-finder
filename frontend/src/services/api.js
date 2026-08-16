import axios from "axios";

/*
|--------------------------------------------------------------------------
| API BASE URL
|--------------------------------------------------------------------------
|
| Local development:
|   http://127.0.0.1:8000
|
| Production / Vercel:
|   https://ai-job-finder-1tyq.onrender.com
|
| Vite uses VITE_API_URL when it is available.
| If it is not configured, the application falls back
| to the local FastAPI backend.
|
*/

const API_BASE_URL =
  import.meta.env.VITE_API_URL ||
  "https://ai-job-finder-1tyq.onrender.com";


/*
|--------------------------------------------------------------------------
| AXIOS INSTANCE
|--------------------------------------------------------------------------
*/

const API = axios.create({

  baseURL: API_BASE_URL

});


/*
|--------------------------------------------------------------------------
| UPLOAD CV
|--------------------------------------------------------------------------
*/

export const uploadCV = (file) => {

  const formData = new FormData();

  formData.append(
    "file",
    file
  );

  return API.post(

    "/jobs/find-matching-jobs",

    formData,

    {
      headers: {
        "Content-Type":
          "multipart/form-data"
      }
    }

  );

};


/*
|--------------------------------------------------------------------------
| EXPORT AXIOS INSTANCE
|--------------------------------------------------------------------------

*/

export default API;