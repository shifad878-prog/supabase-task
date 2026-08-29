const supabaseUrl = "https://oibwlgsbbjlaavbflglb.supabase.co";
const supabaseKey = "sb_publishable_rrGD9f3mmVMgFhFX1NuSqg_qMEqFjZk";

const { createClient } = supabase;

const client = createClient(supabaseUrl, supabaseKey);

console.log(client);


const upload = document.querySelector("#uploadBtn");



upload.addEventListener("click", async () => {

    // Selected image
    const picture = document.querySelector("#picture");
    const uploadedFile = picture.files[0];
    console.log("Selected File:", uploadedFile);


    // Upload image to Supabase Storage
    const { data, error } = await client
        .storage
        .from("images")
        .upload(uploadedFile.name, uploadedFile, {
            cacheControl: "3600",
            upsert: true
        });

    if (error) {
        console.log("Upload Error:", error);
        return;
    }

    console.log("Upload Success:", data);

    //get public URL & showing the file on ui
    const { data: urlData } = client
        .storage
        .from('images')
        .getPublicUrl(uploadedFile.name)
    console.log(urlData.publicUrl)

    const preview = document.querySelector("#preview")
    // const settetURl = `${url}?t=${Date.now()}`

    preview.src = urlData.publicUrl

})
// updating file in supabase
const update = document.querySelector("#updateBtn")

update.addEventListener("click", async () => {
    const file = document.querySelector("#picture")
    const uploadedFile = file.files[0]
    console.log("New Selected File:", uploadedFile);


    const { data, error } = await client
        .storage
        .from('images')
        .update(uploadedFile.name, uploadedFile, {
            cacheControl: '3600',
        })

    if (data) {
        console.log(data)
    }
    else {
        console.log(error)
    }
    // showing the file on ui
    const { data: urlData } = client
        .storage
        .from('images')
        .getPublicUrl(uploadedFile.name)
    console.log(urlData.publicUrl)
    const url = urlData.publicUrl

    const preview = document.querySelector("#preview")

    console.log(url)

    const settetURl = `${url}?t=${Date.now()}`
    console.log(settetURl)

    preview.src = settetURl

});

