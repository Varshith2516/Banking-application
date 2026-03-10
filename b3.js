document.getElementById(account-form).addEventListener('Submit', function(e)
{
    e.preventDefault();
    const accountData=
    {
        accountnumber: document.getElementById('acno').value,
        bankname: document.getElementById(bname).value,
        ifsc:document.getElementById(icode).value
    };
    console.log("Account details are submitted.");
    function showAlert()
    {
        alert('Accountis Added Successfully');
    }
    
    this.request();
});