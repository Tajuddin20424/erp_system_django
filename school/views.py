from django.shortcuts import render
from django.http import JsonResponse
from django.db import connection
from datetime import datetime

# Create your views here.

# ── Subject Views ─────────────────────────────────────────────────────

def add_subject(request):
    return render(request, 'school/subject/add_subject.html')

def save_subject(request):
    if request.method == "POST":
        name = request.POST.get('name')
        subType = request.POST.get('type')

        cursor = connection.cursor()
        sql = """
            INSERT INTO school_subject (name, type)
            VALUES (%s, %s)
        """
        params = [name, subType]
        cursor.execute(sql, params)

        return JsonResponse({"status": "success", "message": "Save Successful!"})
    
    return JsonResponse({"status": "failed", "message": "Invalid entry!"})

def update_subject(request):
    if request.method == "POST":
        name = request.POST.get('name')
        subType = request.POST.get('type')
        sub_id = request.POST.get('sub_id')
        
        cursor = connection.cursor()
        sql = """
            UPDATE school_subject SET name = %s, type = %s
            WHERE id = %s
        """
        params = [name, subType, sub_id] 

        cursor.execute(sql, params)

        return JsonResponse({"status":"success","message":"Updated Successfully!"})
    
    return JsonResponse({"status":"failed","message":"Invalid entry!"})

def delete_subject(request):
    if request.method == "POST":
        sub_id = request.POST.get('sub_id')
        
        cursor = connection.cursor()
        sql = """
            DELETE FROM school_subject 
            WHERE id = %s
        """
        params = [sub_id]
        cursor.execute(sql, params)
        
        return JsonResponse({"status": "success", "message": "Deleted Successfully!"})
        
    return JsonResponse({"status": "failed", "message": "Invalid entry!"})

def load_subject(request):
    cursor = connection.cursor()
    sql = """
        select 
        s.id as id,
        s.name as name,
        s.type as type
        from school_subject s
    """
    params = []
    cursor.execute(sql, params)

    subject_list = [
        {
            "id": row[0],
            "name": row[1],
            "type": row[2]
        }
        for row in cursor.fetchall()
    ]
    return JsonResponse({
        "subject_list": subject_list,
    })


# ── Class Views ───────────────────────────────────────────────────────

def add_class(request):
    return render(request, 'school/class/add_class.html')

def save_class(request):
    if request.method == "POST":
        name = request.POST.get('name')
    
        cursor = connection.cursor()
        sql = """
            INSERT INTO school_class (name)
            VALUES (%s)
        """
        params = [name]
        cursor.execute(sql, params)

        return JsonResponse({"status": "success", "message": "Save Successful!"})
    
    return JsonResponse({"status": "failed", "message": "Invalid entry!"})

def update_class(request):
    if request.method == "POST":
        name = request.POST.get('name')
        class_id = request.POST.get('class_id')
        cursor = connection.cursor()
        sql = """
            UPDATE school_class SET name = %s
            WHERE id = %s
        """
        params = [name, class_id]
        cursor.execute(sql, params)

        return JsonResponse({"status":"success","message":"Updated Successfully!"})
    
    return JsonResponse({"status":"failed","message":"Invalid entry!"})

def delete_class(request):
    if request.method == "POST":
        class_id = request.POST.get('class_id')
        
        cursor = connection.cursor()
        sql = """
            DELETE FROM school_class 
            WHERE id = %s
        """
        params = [class_id]
        cursor.execute(sql, params)
        
        return JsonResponse({"status": "success", "message": "Deleted Successfully!"})
        
    return JsonResponse({"status": "failed", "message": "Invalid entry!"})

def load_class(request):
    cursor = connection.cursor()
    sql = """
        select 
        c.id as id,
        c.name as name
        from school_class c
    """
    params = []
    cursor.execute(sql, params)

    class_list = [
        {
            "id": row[0],
            "name": row[1],
        }
        for row in cursor.fetchall()
    ]
    return JsonResponse({
        "class_list": class_list,
    })


# ── Section Views ─────────────────────────────────────────────────────

def add_section(request):
    return render(request, 'school/section/add_section.html')

def save_section(request):
    if request.method == "POST":
        name = request.POST.get('name')
    
        cursor = connection.cursor()
        sql = """
            INSERT INTO school_section (name)
            VALUES (%s)
        """
        params = [name]
        cursor.execute(sql, params)

        return JsonResponse({"status": "success", "message": "Save Successful!"})
    
    return JsonResponse({"status": "failed", "message": "Invalid entry!"})

def update_section(request):
    if request.method == "POST":
        name = request.POST.get('name')
        sec_id = request.POST.get('sec_id') 
        cursor = connection.cursor()
        sql = """
            UPDATE school_section SET name = %s
            WHERE id = %s
        """
        params = [name, sec_id]
        cursor.execute(sql, params)

        return JsonResponse({"status":"success","message":"Updated Successfully!"})
    
    return JsonResponse({"status":"failed","message":"Invalid entry!"})

def delete_section(request):
    if request.method == "POST":
        sec_id = request.POST.get('sec_id')
        
        cursor = connection.cursor()
        sql = """
            DELETE FROM school_section 
            WHERE id = %s
        """
        params = [sec_id]
        cursor.execute(sql, params)
        
        return JsonResponse({"status": "success", "message": "Deleted Successfully!"})
        
    return JsonResponse({"status": "failed", "message": "Invalid entry!"})

def load_section(request):
    cursor = connection.cursor()
    sql = """
        select 
        s.id as id,
        s.name as name
        from school_section s
    """
    params = []
    cursor.execute(sql, params)

    section_list = [
        {
            "id": row[0],
            "name": row[1],
        }
        for row in cursor.fetchall()
    ]
    return JsonResponse({
        "section_list": section_list,
    })


# ── Class Subject Views ───────────────────────────────────────────────

def add_class_subject_tag(request):
    return render(request, 'school/class_subject/add_class_subject_tag.html')

def get_class_combo(request):
    cursor = connection.cursor()
    cursor.execute("SELECT id, name FROM school_class ORDER BY id")
    class_list = [
        {"id": row[0], "name": row[1]}
        for row in cursor.fetchall()
    ]
    return JsonResponse({"class_list": class_list})

def load_available_subjects(request):
    cursor = connection.cursor()
    cursor.execute("""
        SELECT id, name, type
        FROM school_subject
        ORDER BY name
    """)
    subjects = [
        {"id": row[0], "name": row[1], "type": row[2]}
        for row in cursor.fetchall()
    ]
    return JsonResponse({"available_subjects": subjects})

def load_assigned_subjects(request):
    return JsonResponse({"assigned_subjects": []})

def save_class_subject(request):
    if request.method == "POST":
        class_id = request.POST.get('class_id')
        subject_ids = request.POST.getlist('subject_ids[]')

        cursor = connection.cursor()
        cursor.execute(
            "DELETE FROM school_class_subject_tag WHERE class_id = %s",
            [class_id]
        )
        for sid in subject_ids:
            cursor.execute(
                "INSERT INTO school_class_subject_tag (class_id, subject_id) VALUES (%s, %s)",
                [class_id, sid]
            )

        return JsonResponse({"status": "success", "message": "Saved successfully!"})

    return JsonResponse({"status": "failed", "message": "Invalid request!"})


# ── Class Section Views ───────────────────────────────────────────────

# def add_class_section_tag(request):
#     return render(request, 'school/class_section_tag/class_section_tag.html')


# ১. মূল HTML পেজ রেন্ডার করার ভিউ
def add_class_section_tag(request):
    return render(request, 'school/class_section_tag/class_section_tag.html')


# ২. টেবিলে ডেটা দেখানোর জন্য কুয়েরি (যা কোনো ফিল্টার ছাড়াই সব ডেটা আনবে)
def load_class_section_tag(request):
    try:
        with connection.cursor() as cursor:
            # ক্লাস ম্যাপ তৈরি (ID -> Name)
            cursor.execute("SELECT id, name FROM school_class")
            class_map = {int(row[0]): str(row[1]) for row in cursor.fetchall()}
            
            # সেকশন ম্যাপ তৈরি (ID -> Name)
            cursor.execute("SELECT id, name FROM school_section")
            section_map = {int(row[0]): str(row[1]) for row in cursor.fetchall()}
            
            # মেইন ট্যাগ টেবিল থেকে ডেটা আনা
            cursor.execute("SELECT class_id, section_id FROM school_class_section_tag")
            tag_rows = cursor.fetchall()
            
        # ক্লাস আইডি অনুযায়ী সেকশন গ্রুপ করা
        grouped_data = {}
        for row in tag_rows:
            c_id = int(row[0])
            s_id = int(row[1])
            
            if c_id not in grouped_data:
                grouped_data[c_id] = []
                
            s_name = section_map.get(s_id, f"Sec {s_id}")
            grouped_data[c_id].append(s_name)
            
        # জাভাস্ক্রিপ্টের জন্য স্ট্যান্ডার্ড লিস্ট ফরমেট
        tag_list = []
        for c_id, sections in grouped_data.items():
            c_name = class_map.get(c_id, f"Class {c_id}")
            tag_list.append({
                'class_id': int(c_id),
                'class_name': str(c_name),
                'section_names': ", ".join(sections)
            })
            
    except Exception as e:
        print("🔴 Database Error:", e)
        tag_list = []
        
    return JsonResponse({'tag_list': tag_list})

# ৩. নতুন ট্যাগ ডাটাবেজে সেভ করার ভিউ
def save_class_section_tag(request):
    if request.method == 'POST':
        class_id = request.POST.get('class_id')
        section_ids = request.POST.getlist('section_ids')
        
        with connection.cursor() as cursor:
            for section_id in section_ids:
                cursor.execute(
                    "SELECT id FROM school_class_section_tag WHERE class_id = %s AND section_id = %s",
                    [class_id, section_id]
                )
                if not cursor.fetchone():
                    cursor.execute(
                        "INSERT INTO school_class_section_tag (class_id, section_id, status) VALUES (%s, %s, 1)",
                        [class_id, section_id]
                    )
                    
        return JsonResponse({'status': 'success', 'message': 'Saved successfully'})


# ৪. এডিটের জন্য ডেটা ফেচ করার ভিউ
def fetch_class_section_tag_data(request):
    class_id = request.GET.get('class_id')
    
    with connection.cursor() as cursor:
        cursor.execute(
            "SELECT section_id FROM school_class_section_tag WHERE class_id = %s", 
            [class_id]
        )
        rows = cursor.fetchall()
        section_ids = [int(row[0]) for row in rows]
        
    return JsonResponse({
        'class_id': class_id,
        'section_ids': section_ids
    })


# ৫. ট্যাগ আপডেট করার ভিউ
def update_class_section_tag(request):
    if request.method == 'POST':
        class_id = request.POST.get('class_id')
        section_ids = request.POST.getlist('section_ids')
        
        with connection.cursor() as cursor:
            cursor.execute("DELETE FROM school_class_section_tag WHERE class_id = %s", [class_id])
            for section_id in section_ids:
                cursor.execute(
                    "INSERT INTO school_class_section_tag (class_id, section_id, status) VALUES (%s, %s, 1)",
                    [class_id, section_id]
                )
                
        return JsonResponse({'status': 'success', 'message': 'Updated successfully'})


# ৬. ট্যাগ ডিলিট করার ভিউ
def remove_class_section_tag(request):
    if request.method == 'POST':
        class_id = request.POST.get('class_id')
        
        with connection.cursor() as cursor:
            cursor.execute("DELETE FROM school_class_section_tag WHERE class_id = %s", [class_id])
            
        return JsonResponse({'status': 'remove', 'message': 'Deleted successfully'})


# ── Student Admission Views & AJAX APIs ─────────────────────────────────

def add_student_admission(request):
    return render(request, 'school/student_admission/student_admission.html')


def load_admission_class(request):
    cursor = connection.cursor()
    cursor.execute("""
        SELECT id, name, status
        FROM school_class
        WHERE status = '1'
        ORDER BY id ASC
    """)
    class_list = []
    for row in cursor.fetchall():
        class_list.append({
            "id": row[0],
            "name": row[1],
            "status": row[2],
        })
    return JsonResponse({"class_list": class_list})


def load_admission_section(request):
    class_id = request.GET.get("class_id")
    if not class_id:
        return JsonResponse({"section_list": []})

    cursor = connection.cursor()
    cursor.execute("""
        SELECT id, name
        FROM school_section
        WHERE status = 'A'
        ORDER BY id ASC
    """)

    section_list = []
    for row in cursor.fetchall():
        section_list.append({
            "id": row[0],
            "name": row[1],
        })
    return JsonResponse({"section_list": section_list})


def load_admission_subject(request):
    class_id = request.GET.get("class_id")
    if not class_id:
        return JsonResponse({"subject_list": []})

    cursor = connection.cursor()
    cursor.execute("""
        SELECT id, name, type
        FROM school_subject
        WHERE status IN ('1', 'A')
        AND LOWER(type) = 'selective'
        ORDER BY id ASC
    """)

    subject_list = []
    for row in cursor.fetchall():
        subject_list.append({
            "id": row[0],
            "name": row[1],
            "type": row[2],
        })
    return JsonResponse({"subject_list": subject_list})


def save_student_admission(request):
    if request.method == "POST":
        # ফর্ম থেকে আসা ডাটা রিসিভ করা
        name = request.POST.get("name")
        dob = request.POST.get("dob") or None
        father = request.POST.get("father") or request.POST.get("father_name")
        mother = request.POST.get("mother") or request.POST.get("mother_name")
        gender = request.POST.get("gender")
        mobile = request.POST.get("mobile")
        email = request.POST.get("email")
        remake = request.POST.get("remake") or request.POST.get("remarks")

        admission_date = request.POST.get("admission_date")
        class_id = request.POST.get("class_id")
        section_id = request.POST.get("section_id")
        
        # সাবজেক্ট আইডি লিস্ট
        subject_ids = request.POST.getlist("subject_ids") or request.POST.getlist("subject_ids[]")

        added_on = datetime.now()
        added_by = request.user.id if request.user.is_authenticated else None

        cursor = connection.cursor()
        try:
            # ১. school_student টেবিলে ডাটা ইনসার্ট 
            # (এখানে কোনো student_id বা status রাখা যাবে না, কারণ টেবিলে এই কলামগুলো নেই)
            cursor.execute("""
                INSERT INTO school_student
                (name, dob, father_name, mother_name, gender, mobile, email, remarks, admission_date, class_id, section_id)
                VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
            """, [name, dob, father, mother, gender, mobile, email, remake, admission_date, class_id, section_id])
            
            # সদ্য ইনসার্ট হওয়া স্টুডেন্টের অটো-ইনক্রিমেন্ট 'id' তুলে আনা
            student_id = cursor.lastrowid

            # ২. school_student_admission টেবিলে ডাটা ইনসার্ট
            cursor.execute("""
                INSERT INTO school_student_admission
                (student_id, admission_date, class_id, section_id, added_on, added_by, status)
                VALUES (%s, %s, %s, %s, %s, %s, '1')
            """, [student_id, admission_date, class_id, section_id, added_on, added_by])

            # ৩. school_student_subjects টেবিলে সাবজেক্ট ম্যাপিং ইনসার্ট
            if subject_ids:
                for subject_id in subject_ids:
                    cursor.execute("""
                        INSERT INTO school_student_subjects
                        (student_id, class_id, subject_id, status)
                        VALUES (%s, %s, %s, '1')
                    """, [student_id, class_id, subject_id])

            return JsonResponse({"status": "save", "student_id": student_id})
            
        except Exception as e:
            print("Database Error:", str(e))
            return JsonResponse({"status": "error", "message": str(e)})

    return JsonResponse({"status": "error", "message": "Invalid request"})



# ── Result Grade Views (Raw SQL Match with JS fields) ──────────────────

def add_result_grade(request):
    return render(request, 'school/result_grade/result_grade.html')

def load_result_grade(request):
    cursor = connection.cursor()
    # ডাটাবেজের সঠিক কলাম নাম অনুযায়ী SQL কুয়েরি ফিক্স করা হলো
    sql = """
        SELECT id, grade_name, grade_num, percentage_from, percentage_to 
        FROM school_result_grade 
        ORDER BY grade_num DESC
    """
    cursor.execute(sql)
    
    grade_list = [
        {
            "id": row[0],
            "grade_name": row[1],
            "grade_num": float(row[2]) if row[2] is not None else 0.0, 
            "percentage_from": row[3],
            "percentage_to": row[4]
        }
        for row in cursor.fetchall()
    ]
    return JsonResponse({"status": True, "data": grade_list})

def save_result_grade(request):
    if request.method == "POST":
        grade_name = request.POST.get('grade_name')
        grade_num = request.POST.get('grade_num') or 0
        percentage_from = request.POST.get('percentage_from') or 0
        percentage_to = request.POST.get('percentage_to') or 0

        cursor = connection.cursor()
        # কলামের নাম ডাটাবেজ টেবিল অনুযায়ী ঠিক করা হলো
        sql = """
            INSERT INTO school_result_grade (grade_name, grade_num, percentage_from, percentage_to)
            VALUES (%s, %s, %s, %s)
        """
        try:
            cursor.execute(sql, [grade_name, grade_num, percentage_from, percentage_to])
            return JsonResponse({"status": True, "message": "Saved successfully"})
        except Exception as e:
            return JsonResponse({"status": False, "message": str(e)})

    return JsonResponse({"status": False, "message": "Invalid request."})

def fetch_result_grade(request):
    if request.method == "GET":
        id = request.GET.get('id')
        cursor = connection.cursor()
        sql = """
            SELECT id, grade_name, grade_num, percentage_from, percentage_to 
            FROM school_result_grade 
            WHERE id = %s
        """
        cursor.execute(sql, [id])
        row = cursor.fetchone()
        
        data = []
        if row:
            data.append({
                "id": row[0],
                "grade_name": row[1],
                "grade_num": float(row[2]) if row[2] is not None else 0.0,
                "percentage_from": row[3],
                "percentage_to": row[4]
            })
            
        return JsonResponse({"status": True, "data": data})

def update_result_grade(request):
    if request.method == "POST":
        grade_id = request.POST.get('grade_id')
        grade_name = request.POST.get('grade_name')
        grade_num = request.POST.get('grade_num') or 0
        percentage_from = request.POST.get('percentage_from') or 0
        percentage_to = request.POST.get('percentage_to') or 0

        cursor = connection.cursor()
        sql = """
            UPDATE school_result_grade 
            SET grade_name = %s, grade_num = %s, percentage_from = %s, percentage_to = %s
            WHERE id = %s
        """
        try:
            cursor.execute(sql, [grade_name, grade_num, percentage_from, percentage_to, grade_id])
            return JsonResponse({"status": True, "message": "Updated successfully"})
        except Exception as e:
            return JsonResponse({"status": False, "message": str(e)})

    return JsonResponse({"status": False, "message": "Invalid request."})

def remove_result_grade(request):
    if request.method == "POST":
        grade_id = request.POST.get('grade_id')

        cursor = connection.cursor()
        sql = "DELETE FROM school_result_grade WHERE id = %s"
        try:
            cursor.execute(sql, [grade_id])
            return JsonResponse({"status": True, "message": "Deleted successfully"})
        except Exception as e:
            return JsonResponse({"status": False, "message": str(e)})

    return JsonResponse({"status": False, "message": "Invalid request."})


# ── Exam Name URLs & APIs ─────────────────────────────────────────────

def add_exam_name(request):
    return render(request, 'school/exam_name/exam_name.html')

def load_exam_name(request):
    cursor = connection.cursor()
    sql = "SELECT id, name FROM school_exam_name ORDER BY id DESC"
    cursor.execute(sql)
    
    exam_list = [
        {
            "id": row[0],
            "name": row[1]
        }
        for row in cursor.fetchall()
    ]
    return JsonResponse({"status": True, "data": exam_list})

def save_exam_name(request):
    if request.method == "POST":
        name = request.POST.get('name')

        cursor = connection.cursor()
        sql = "INSERT INTO school_exam_name (name) VALUES (%s)"
        try:
            cursor.execute(sql, [name])
            return JsonResponse({"status": True, "message": "Saved successfully"})
        except Exception as e:
            return JsonResponse({"status": False, "message": str(e)})

    return JsonResponse({"status": False, "message": "Invalid request."})

def fetch_exam_name(request):
    if request.method == "GET":
        exam_id = request.GET.get('id')
        cursor = connection.cursor()
        sql = "SELECT id, name FROM school_exam_name WHERE id = %s"
        cursor.execute(sql, [exam_id])
        row = cursor.fetchone()
        
        data = []
        if row:
            data.append({
                "id": row[0],
                "name": row[1]
            })
            
        return JsonResponse({"status": True, "data": data})

def update_exam_name(request):
    if request.method == "POST":
        exam_id = request.POST.get('exam_id')
        name = request.POST.get('name')

        cursor = connection.cursor()
        sql = "UPDATE school_exam_name SET name = %s WHERE id = %s"
        try:
            cursor.execute(sql, [name, exam_id])
            return JsonResponse({"status": True, "message": "Updated successfully"})
        except Exception as e:
            return JsonResponse({"status": False, "message": str(e)})

    return JsonResponse({"status": False, "message": "Invalid request."})

def remove_exam_name(request):
    if request.method == "POST":
        exam_id = request.POST.get('exam_id')

        cursor = connection.cursor()
        sql = "DELETE FROM school_exam_name WHERE id = %s"
        try:
            cursor.execute(sql, [exam_id])
            return JsonResponse({"status": True, "message": "Deleted successfully"})
        except Exception as e:
            return JsonResponse({"status": False, "message": str(e)})

    return JsonResponse({"status": False, "message": "Invalid request."})


# ── Result Entry Rendering ───────────────────────────────────────────

def add_result_entry(request):
    return render(request, 'school/result_entry/result_entry.html')


# ── Dropdown Loaders ─────────────────────────────────────────────────

def load_result_exam(request):
    cursor = connection.cursor()
    cursor.execute("SELECT id, name FROM school_exam_name ORDER BY id DESC")
    exam_list = [{"id": row[0], "name": row[1]} for row in cursor.fetchall()]
    return JsonResponse({"exam_list": exam_list})

def load_result_class(request):
    cursor = connection.cursor()
    cursor.execute("SELECT id, name FROM school_class ORDER BY id ASC")
    class_list = [{"id": row[0], "name": row[1]} for row in cursor.fetchall()]
    return JsonResponse({"class_list": class_list})

def load_result_section(request):
    class_id = request.GET.get('class_id')
    cursor = connection.cursor()
    
    sql = """
        SELECT DISTINCT s.id, s.name 
        FROM school_section s
        INNER JOIN school_class_section_tag t ON s.id = t.section_id
        WHERE t.class_id = %s
    """
    try:
        cursor.execute(sql, [class_id])
        rows = cursor.fetchall()
    except Exception:
        cursor.execute("SELECT id, name FROM school_section")
        rows = cursor.fetchall()
        
    section_list = [{"id": row[0], "name": row[1]} for row in rows]
    return JsonResponse({"section_list": section_list})

def load_result_student(request):
    class_id = request.GET.get('class_id')
    section_id = request.GET.get('section_id')
    
    cursor = connection.cursor()
    sql = "SELECT id, name FROM school_student_admission WHERE class_id = %s AND section_id = %s"
    try:
        cursor.execute(sql, [class_id, section_id])
        rows = cursor.fetchall()
    except Exception:
        cursor.execute("SELECT id, name FROM school_student WHERE class_id = %s AND section_id = %s", [class_id, section_id])
        rows = cursor.fetchall()
        
    student_list = [{"id": row[0], "name": row[1]} for row in rows]
    return JsonResponse({"student_list": student_list})

def load_result_subject(request):
    class_id = request.GET.get('class_id')
    cursor = connection.cursor()
    
    sql = """
        SELECT s.id, s.name, s.type 
        FROM school_subject s
        INNER JOIN school_class_subject_tag t ON s.id = t.subject_id
        WHERE t.class_id = %s
    """
    try:
        cursor.execute(sql, [class_id])
        rows = cursor.fetchall()
    except Exception:
        cursor.execute("SELECT id, name, type FROM school_subject")
        rows = cursor.fetchall()

    subject_list = [{"id": row[0], "name": row[1], "type": row[2] if row[2] else 'Theory'} for row in rows]
    return JsonResponse({"subject_list": subject_list})


# ── Save Result Entry Processor ──────────────────────────────────────

def save_result_entry(request):
    if request.method == "POST":
        exam_id = request.POST.get('exam_id')
        exam_date = request.POST.get('exam_date')
        class_id = request.POST.get('class_id')
        section_id = request.POST.get('section_id')
        student_id = request.POST.get('student_id')
        
        subject_ids = request.POST.getlist('subject_ids')
        subject_numbers = request.POST.getlist('subject_numbers')

        cursor = connection.cursor()
        try:
            for sub_id, score in zip(subject_ids, subject_numbers):
                score_val = float(score) if score else 0.0
                
                grade_sql = """
                    SELECT id FROM school_result_grade 
                    WHERE %s BETWEEN min_mark AND max_mark LIMIT 1
                """
                cursor.execute(grade_sql, [score_val])
                grade_row = cursor.fetchone()
                grade_id = grade_row[0] if grade_row else None

                check_sql = """
                    SELECT id FROM school_result_details 
                    WHERE student_id = %s AND class_id = %s AND exam_id = %s AND subject_id = %s
                """
                cursor.execute(check_sql, [student_id, class_id, exam_id, sub_id])
                existing = cursor.fetchone()

                if existing:
                    update_sql = """
                        UPDATE school_result_details 
                        SET section_id = %s, subject_number = %s, grade_id = %s, status = 1
                        WHERE id = %s
                    """
                    cursor.execute(update_sql, [section_id, score_val, grade_id, existing[0]])
                else:
                    insert_sql = """
                        INSERT INTO school_result_details 
                        (student_id, class_id, section_id, exam_id, subject_id, subject_number, grade_id, status)
                        VALUES (%s, %s, %s, %s, %s, %s, %s, 1)
                    """
                    cursor.execute(insert_sql, [student_id, class_id, section_id, exam_id, sub_id, score_val, grade_id])

            return JsonResponse({"status": "save"})
        except Exception as e:
            return JsonResponse({"status": "failed", "message": str(e)})

    return JsonResponse({"status": "failed", "message": "Invalid request method."})


# ── Result View Rendering ───────────────────────────────────────────

def add_result_view(request):
    return render(request, 'school/result_view/result_view.html')


# ── Dropdowns for Result View ─────────────────────────────────────────

def load_result_view_exam(request):
    cursor = connection.cursor()
    cursor.execute("SELECT id, name FROM school_exam_name ORDER BY id DESC")
    exam_list = [{"id": row[0], "name": row[1]} for row in cursor.fetchall()]
    return JsonResponse({"exam_list": exam_list})

def load_result_view_class(request):
    cursor = connection.cursor()
    cursor.execute("SELECT id, name FROM school_class ORDER BY id ASC")
    class_list = [{"id": row[0], "name": row[1]} for row in cursor.fetchall()]
    return JsonResponse({"class_list": class_list})

def load_result_view_section(request):
    class_id = request.GET.get('class_id')
    cursor = connection.cursor()
    sql = """
        SELECT DISTINCT s.id, s.name FROM school_section s
        INNER JOIN school_class_section_tag t ON s.id = t.section_id
        WHERE t.class_id = %s
    """
    try:
        cursor.execute(sql, [class_id])
        rows = cursor.fetchall()
    except Exception:
        cursor.execute("SELECT id, name FROM school_section")
        rows = cursor.fetchall()
    section_list = [{"id": row[0], "name": row[1]} for row in rows]
    return JsonResponse({"section_list": section_list})


# ── Search & Filter Logic ──────────────────────────────────────────────

def search_result_view(request):
    exam_id = request.GET.get('exam_id')
    class_id = request.GET.get('class_id')
    section_id = request.GET.get('section_id')
    
    cursor = connection.cursor()
    sql = """
        SELECT 
            d.student_id as id,
            std.name as student_name,
            ex.name as exam_name,
            cl.name as class_name,
            se.name as section_name,
            SUM(d.subject_number) as total_number,
            AVG(d.subject_number) as avg_number,
            MAX(d.exam_date) as exam_date
        FROM school_result_details d
        INNER JOIN school_student std ON d.student_id = std.id
        INNER JOIN school_exam_name ex ON d.exam_id = ex.id
        INNER JOIN school_class cl ON d.class_id = cl.id
        INNER JOIN school_section se ON d.section_id = se.id
        WHERE d.exam_id = %s AND d.class_id = %s AND d.section_id = %s
        GROUP BY d.student_id, std.name, ex.name, cl.name, se.name
    """
    cursor.execute(sql, [exam_id, class_id, section_id])
    rows = cursor.fetchall()
    
    result_list = []
    for row in rows:
        avg_mark = float(row[6]) if row[6] else 0.0
        
        grade_cursor = connection.cursor()
        grade_cursor.execute(
            "SELECT name FROM school_result_grade WHERE %s BETWEEN min_mark AND max_mark LIMIT 1", 
            [avg_mark]
        )
        grade_row = grade_cursor.fetchone()
        grade_name = grade_row[0] if grade_row else "F"

        result_list.append({
            "id": row[0],
            "student_name": row[1],
            "exam_name": row[2],
            "class_name": row[3],
            "section_name": row[4],
            "total_number": float(row[5]) if row[5] else 0.0,
            "grade_name": grade_name,
            "remarks": "Passed" if grade_name != "F" else "Failed",
            "exam_date": str(row[7]) if row[7] else ""
        })
        
    return JsonResponse({"result_list": result_list})


# ── Load Details for Sub-Table ─────────────────────────────────────────

def load_result_details(request):
    student_id = request.GET.get('result_id')
    cursor = connection.cursor()
    
    sql = """
        SELECT sub.name, sub.type, d.subject_number, g.name 
        FROM school_result_details d
        INNER JOIN school_subject sub ON d.subject_id = sub.id
        LEFT JOIN school_result_grade g ON d.grade_id = g.id
        WHERE d.student_id = %s
    """
    cursor.execute(sql, [student_id])
    
    details_list = [
        {
            "subject_name": row[0],
            "subject_type": row[1] if row[1] else "Theory",
            "subject_number": float(row[2]) if row[2] else 0.0,
            "grade_name": row[3] if row[3] else ""
        }
        for row in cursor.fetchall()
    ]
    return JsonResponse({"details_list": details_list})


# ── Fetch For Edit Modals/Forms ───────────────────────────────────────

def fetch_result_edit(request):
    student_id = request.GET.get('result_id')
    cursor = connection.cursor()
    
    cursor.execute("SELECT MAX(exam_date), 'Regular Exam' FROM school_result_details WHERE student_id = %s", [student_id])
    main_row = cursor.fetchone()
    
    main_data = {
        "exam_date": str(main_row[0]) if main_row[0] else "",
        "remarks": main_row[1]
    }
    
    sql = """
        SELECT d.subject_id, sub.name, sub.type, d.subject_number 
        FROM school_result_details d
        INNER JOIN school_subject sub ON d.subject_id = sub.id
        WHERE d.student_id = %s
    """
    cursor.execute(sql, [student_id])
    
    subject_list = [
        {
            "subject_id": row[0],
            "subject_name": row[1],
            "subject_type": row[2] if row[2] else "Theory",
            "subject_number": float(row[3]) if row[3] else 0.0
        }
        for row in cursor.fetchall()
    ]
    
    return JsonResponse({
        "status": "success",
        "main_data": main_data,
        "subject_list": subject_list
    })


# ── Update Logic ───────────────────────────────────────────────────────

def update_result_entry(request):
    if request.method == "POST":
        student_id = request.POST.get('result_id')
        exam_date = request.POST.get('exam_date')
        
        subject_ids = request.POST.getlist('subject_ids')
        subject_numbers = request.POST.getlist('subject_numbers')
        
        cursor = connection.cursor()
        try:
            for sub_id, score in zip(subject_ids, subject_numbers):
                score_val = float(score) if score else 0.0
                
                grade_sql = "SELECT id FROM school_result_grade WHERE %s BETWEEN min_mark AND max_mark LIMIT 1"
                cursor.execute(grade_sql, [score_val])
                g_row = cursor.fetchone()
                grade_id = g_row[0] if g_row else None
                
                update_sql = """
                    UPDATE school_result_details 
                    SET subject_number = %s, grade_id = %s, exam_date = %s
                    WHERE student_id = %s AND subject_id = %s
                """
                cursor.execute(update_sql, [score_val, grade_id, exam_date, student_id, sub_id])
                
            return JsonResponse({"status": "success", "message": "Result updated successfully!"})
        except Exception as e:
            return JsonResponse({"status": "failed", "message": str(e)})

    return JsonResponse({"status": "failed", "message": "Invalid request method."})


# ── Class Section Tag APIs 

def load_class_section_tag(request):
    cursor = connection.cursor()
    sql = """
        SELECT 
            t.class_id, 
            c.name as class_name, 
            GROUP_CONCAT(s.name SEPARATOR ', ') as section_names
        FROM school_class_section_tag t
        INNER JOIN school_class c ON t.class_id = c.id
        INNER JOIN school_section s ON t.section_id = s.id
        GROUP BY t.class_id, c.name
        ORDER BY t.class_id DESC
    """
    tag_list = []
    try:
        cursor.execute(sql)
        for row in cursor.fetchall():
            tag_list.append({
                "class_id": row[0],
                "class_name": row[1],
                "sections": row[2]  # JS ফাইলের 'item.sections' এর সাথে ম্যাচ রাখা হলো
            })
    except Exception as e:
        try:
            sql_backup = """
                SELECT 
                    t.class_id_id, 
                    c.name as class_name, 
                    GROUP_CONCAT(s.name SEPARATOR ', ') as section_names
                FROM school_class_section_tag t
                INNER JOIN school_class c ON t.class_id_id = c.id
                INNER JOIN school_section s ON t.section_id_id = s.id
                GROUP BY t.class_id_id, c.name
                ORDER BY t.class_id_id DESC
            """
            cursor.execute(sql_backup)
            for row in cursor.fetchall():
                tag_list.append({
                    "class_id": row[0],
                    "class_name": row[1],
                    "sections": row[2]
                })
        except Exception:
            tag_list = []
        
    return JsonResponse({"status": True, "data": tag_list})


def save_class_section_tag(request):
    if request.method == "POST":
        class_id = request.POST.get('class_id')
        # ফ্রন্টএন্ড থেকে সাধারণত সেকশনের অ্যারে পাঠানো হয়
        section_ids = request.POST.getlist('section_ids[]') or request.POST.getlist('section_ids')

        if not class_id or not section_ids:
            return JsonResponse({"status": False, "message": "Class and sections are required!"})

        cursor = connection.cursor()
        try:
            # ওল্ড ট্যাগিং রিমুভ করা হচ্ছে ডুপ্লিকেট এড়াতে
            cursor.execute("DELETE FROM school_class_section_tag WHERE class_id = %s", [class_id])
            
            # লুপ চালিয়ে ইনসার্ট
            for sid in section_ids:
                cursor.execute(
                    "INSERT INTO school_class_section_tag (class_id, section_id) VALUES (%s, %s)",
                    [class_id, sid]
                )
            return JsonResponse({"status": True, "message": "Saved successfully!"})
        except Exception as e:
            return JsonResponse({"status": False, "message": str(e)})

    return JsonResponse({"status": False, "message": "Invalid request."})


def fetch_class_section_tag_data(request):
    class_id = request.GET.get('class_id')
    cursor = connection.cursor()
    try:
        cursor.execute("SELECT section_id FROM school_class_section_tag WHERE class_id = %s", [class_id])
        section_ids = [row[0] for row in cursor.fetchall()]
        return JsonResponse({"status": True, "class_id": class_id, "section_ids": section_ids})
    except Exception as e:
        return JsonResponse({"status": False, "message": str(e)})


def update_class_section_tag(request):
    if request.method == "POST":
        class_id = request.POST.get('class_id')
        section_ids = request.POST.getlist('section_ids[]') or request.POST.getlist('section_ids')

        cursor = connection.cursor()
        try:
            cursor.execute("DELETE FROM school_class_section_tag WHERE class_id = %s", [class_id])
            for sid in section_ids:
                cursor.execute(
                    "INSERT INTO school_class_section_tag (class_id, section_id) VALUES (%s, %s)",
                    [class_id, sid]
                )
            return JsonResponse({"status": True, "message": "Updated successfully!"})
        except Exception as e:
            return JsonResponse({"status": False, "message": str(e)})

    return JsonResponse({"status": False, "message": "Invalid request."})


def remove_class_section_tag(request):
    if request.method == "POST":
        class_id = request.POST.get('class_id')
        cursor = connection.cursor()
        try:
            cursor.execute("DELETE FROM school_class_section_tag WHERE class_id = %s", [class_id])
            return JsonResponse({"status": True, "message": "Deleted successfully!"})
        except Exception as e:
            return JsonResponse({"status": False, "message": str(e)})

    return JsonResponse({"status": False, "message": "Invalid request."})