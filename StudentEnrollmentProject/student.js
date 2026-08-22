var connToken = "YOUR_CONNECTION_TOKEN";
var dbName = "SCHOOL-DB";
var relName = "STUDENT-TABLE";

var imlPartUrl = "/api/iml";
var irlPartUrl = "/api/irl";

$(document).ready(function () {
  resetForm();

  $("#rollNo").on("blur", function () {
    checkRollNo();
  });

  $("#saveBtn").on("click", function () {
    saveStudent();
  });

  $("#updateBtn").on("click", function () {
    updateStudent();
  });

  $("#resetBtn").on("click", function () {
    resetForm();
  });
});

function resetForm() {
  $("#rollNo").val("");
  $("#fullName").val("");
  $("#studentClass").val("");
  $("#birthDate").val("");
  $("#address").val("");
  $("#enrollmentDate").val("");

  $("#fullName").prop("disabled", true);
  $("#studentClass").prop("disabled", true);
  $("#birthDate").prop("disabled", true);
  $("#address").prop("disabled", true);
  $("#enrollmentDate").prop("disabled", true);

  $("#saveBtn").prop("disabled", true);
  $("#updateBtn").prop("disabled", true);
  $("#resetBtn").prop("disabled", true);

  $("#rollNo").prop("disabled", false);
  $("#rollNo").focus();
}

function enableFields() {
  $("#fullName").prop("disabled", false);
  $("#studentClass").prop("disabled", false);
  $("#birthDate").prop("disabled", false);
  $("#address").prop("disabled", false);
  $("#enrollmentDate").prop("disabled", false);

  $("#resetBtn").prop("disabled", false);
}

function checkRollNo() {
  var rollNo = $("#rollNo").val().trim();

  if (rollNo === "") {
    return;
  }

  var getRequest = createGET_BY_KEYRequest(
    connToken,
    dbName,
    relName,
    JSON.stringify({
      "Roll-No": rollNo,
    }),
  );

  jQuery.ajaxSetup({ async: false });

  var result = executeCommand(getRequest, irlPartUrl);

  jQuery.ajaxSetup({ async: true });

  if (result.status === 200) {
    // Existing student
    getStudent();
  } else {
    // New student
    enableFields();

    $("#saveBtn").prop("disabled", false);
    $("#updateBtn").prop("disabled", true);
    $("#fullname").focus();
    alert("New Roll No. You can enter student details.");
  }
}

function getStudent() {
  var rollNo = $("#rollNo").val().trim();

  var getRequest = createGET_BY_KEYRequest(
    connToken,
    dbName,
    relName,
    JSON.stringify({
      "Roll-No": rollNo,
    }),
  );

  jQuery.ajaxSetup({ async: false });

  var result = executeCommand(getRequest, irlPartUrl);

  jQuery.ajaxSetup({ async: true });

  if (result.status === 200) {
    var record = JSON.parse(result.data).record;

    $("#fullName").val(record["Full-Name"]);
    $("#studentClass").val(record["Class"]);
    $("#birthDate").val(record["Birth-Date"]);
    $("#address").val(record["Address"]);
    $("#enrollmentDate").val(record["Enrollment-Date"]);

    enableFields();

    $("#saveBtn").prop("disabled", true);
    $("#updateBtn").prop("disabled", false);
    $("#resetBtn").prop("disabled", false);
    $("#fullname").focus();
    alert("Student already exists. You can update the record.");
  } else {
    alert("Unable to retrieve student record.");
  }
}

function saveStudent() {
  if (!validateForm()) {
    return;
  }
  var jsonStr = {
    "Roll-No": $("#rollNo").val(),
    "Full-Name": $("#fullName").val(),
    Class: $("#studentClass").val(),
    "Birth-Date": $("#birthDate").val(),
    Address: $("#address").val(),
    "Enrollment-Date": $("#enrollmentDate").val(),
  };

  var putRequest = createPUTRequest(
    connToken,
    JSON.stringify(jsonStr),
    dbName,
    relName,
  );

  jQuery.ajaxSetup({ async: false });

  var result = executeCommand(putRequest, imlPartUrl);

  jQuery.ajaxSetup({ async: true });

  if (result.status === 200) {
    alert("Student saved successfully!");

    resetForm();
  } else {
    alert("Error while saving student.");
  }
}

//for the validation
function validateForm() {
  if ($("#rollNo").val().trim() === "") {
    alert("Roll No. cannot be empty.");
    $("#rollNo").focus();
    return false;
  }

  if ($("#fullName").val().trim() === "") {
    alert("Full Name cannot be empty.");
    $("#fullName").focus();
    return false;
  }

  if ($("#studentClass").val().trim() === "") {
    alert("Class cannot be empty.");
    $("#studentClass").focus();
    return false;
  }

  if ($("#birthDate").val().trim() === "") {
    alert("Birth Date cannot be empty.");
    $("#birthDate").focus();
    return false;
  }

  if ($("#address").val().trim() === "") {
    alert("Address cannot be empty.");
    $("#address").focus();
    return false;
  }

  if ($("#enrollmentDate").val().trim() === "") {
    alert("Enrollment Date cannot be empty.");
    $("#enrollmentDate").focus();
    return false;
  }

  return true;
}

function updateStudent() {
  if (!validateForm()) {
    return;
  }
  var jsonStr = {
    "Roll-No": $("#rollNo").val(),
    "Full-Name": $("#fullName").val(),
    Class: $("#studentClass").val(),
    "Birth-Date": $("#birthDate").val(),
    Address: $("#address").val(),
    "Enrollment-Date": $("#enrollmentDate").val(),
  };

  var updateRequest = createUPDATERecordRequest(
    connToken,
    dbName,
    relName,
    JSON.stringify(jsonStr),
  );

  jQuery.ajaxSetup({ async: false });

  var result = executeCommand(updateRequest, imlPartUrl);

  jQuery.ajaxSetup({ async: true });

  if (result.status === 200) {
    alert("Student updated successfully!");

    resetForm();
  } else {
    alert("Error while updating student.");
  }
}
