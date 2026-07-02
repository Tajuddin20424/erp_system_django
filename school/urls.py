from django.urls import path
from . import views

urlpatterns = [
    # ── Subject URLs ──────────────────────────────────────
    path('add-subject/', views.add_subject, name='add_subject'),
    path('load-subject/', views.load_subject, name='load_subject'),
    path('save-subject/', views.save_subject, name='save_subject'),
    path('update-subject/', views.update_subject, name='update_subject'),
    path('delete-subject/', views.delete_subject, name='delete_subject'),

    # ── Class URLs ────────────────────────────────────────
    path('add-class/', views.add_class, name='add_class'),
    path('load-class/', views.load_class, name='load_class'),
    path('save-class/', views.save_class, name='save_class'),
    path('update-class/', views.update_class, name='update_class'),
    path('delete-class/', views.delete_class, name='delete_class'), 

    # ── Section URLs ──────────────────────────────────────
    path('add-section/', views.add_section, name='add_section'),
    path('load-section/', views.load_section, name='load_section'),
    path('save-section/', views.save_section, name='save_section'),
    path('update-section/', views.update_section, name='update_section'),   
    path('delete-section/', views.delete_section, name='delete_section'), 

    # ── Class Subject Tag URLs ────────────────────────────
    path('add-class-subject-tag/', views.add_class_subject_tag, name='add_class_subject_tag'),
    path('save-class-subject/', views.save_class_subject, name='save_class_subject'),
    path('get-class-combo/', views.get_class_combo, name='get_class_combo'),
    path('load-available-subjects/', views.load_available_subjects, name='load_available_subjects'),
    path('load-assigned-subjects/', views.load_assigned_subjects, name='load_assigned_subjects'),

    # ── Class Section Tag URLs ────────────────────────────
    # path('add-class-section-tag/', views.add_class_section_tag, name='add_class_section_tag'),
    # path('load-class-section-tag/', views.load_class_section_tag, name='load_class_section_tag'),
    # path('save-class-section-tag/', views.save_class_section_tag, name='save_class_section_tag'),
    # path('fetch-class-section-tag-data/', views.fetch_class_section_tag_data, name='fetch_class_section_tag_data'),
    # path('update-class-section-tag/', views.update_class_section_tag, name='update_class_section_tag'),
    # path('remove-class-section-tag/', views.remove_class_section_tag, name='remove_class_section_tag'),


    # ── Class Section Tag URLs ────────────────────────────
    path('add-class-section-tag/', views.add_class_section_tag, name='add_class_section_tag'),
    path('load-class-section-tag/', views.load_class_section_tag, name='load_class_section_tag'),
    path('save-class-section-tag/', views.save_class_section_tag, name='save_class_section_tag'),
    path('fetch-class-section-tag-data/', views.fetch_class_section_tag_data, name='fetch_class_section_tag_data'),
    path('update-class-section-tag/', views.update_class_section_tag, name='update_class_section_tag'),
    path('remove-class-section-tag/', views.remove_class_section_tag, name='remove_class_section_tag'),

    # ── Student Admission Views & AJAX APIs ───────────────
    path('add-student-admission/', views.add_student_admission, name='add_student_admission'), 
    path('load-admission-class/', views.load_admission_class, name='load_admission_class'),
    path('load-admission-section/', views.load_admission_section, name='load_admission_section'),
    path('load-admission-subject/', views.load_admission_subject, name='load_admission_subject'),
    path('save-student-admission/', views.save_student_admission, name='save_student_admission'),

    # ── Result Grade URLs ────────────────────────────────────────────────
    path('add-result-grade/', views.add_result_grade, name='add_result_grade'),
    path('load-result-grade/', views.load_result_grade, name='load_result_grade'),
    path('save-result-grade/', views.save_result_grade, name='save_result_grade'),
    path('fetch-result-grade/', views.fetch_result_grade, name='fetch_result_grade'),
    path('update-result-grade/', views.update_result_grade, name='update_result_grade'),
    path('remove-result-grade/', views.remove_result_grade, name='remove_result_grade'),

    # ── Exam Name URLs ──────────────────────────────────────────────────
    path('add-exam-name/', views.add_exam_name, name='add_exam_name'),
    path('load-exam-name/', views.load_exam_name, name='load_exam_name'),
    path('save-exam-name/', views.save_exam_name, name='save_exam_name'),
    path('fetch-exam-name/', views.fetch_exam_name, name='fetch_exam_name'),
    path('update-exam-name/', views.update_exam_name, name='update_exam_name'),
    path('remove-exam-name/', views.remove_exam_name, name='remove_exam_name'),

    # ── Result Entry URLs ────────────────────────────────────────────────
    path('add-result-entry/', views.add_result_entry, name='add_result_entry'),
    path('load-result-exam/', views.load_result_exam, name='load_result_exam'),
    path('load-result-class/', views.load_result_class, name='load_result_class'),
    path('load-result-section/', views.load_result_section, name='load_result_section'),
    path('load-result-student/', views.load_result_student, name='load_result_student'),
    path('load-result-subject/', views.load_result_subject, name='load_result_subject'),
    path('save-result-entry/', views.save_result_entry, name='save_result_entry'),

    # ── Result View URLs ──────────────────────────────────────────────────
    # path('add-result-view/', views.add_result_view, name='add_result_view'),
    # path('load-result-view-exam/', views.load_result_view_exam, name='load_result_view_exam'),
    # path('load-result-view-class/', views.load_result_view_class, name='load_result_view_class'),
    # path('load-result-view-section/', views.load_result_view_section, name='load_result_view_section'),
    # path('search-result-view/', views.search_result_view, name='search_result_view'),
    # path('load-result-details/', views.load_result_details, name='load_result_details'),
    # path('fetch-result-edit/', views.fetch_result_edit, name='fetch_result_edit'),
    # path('update-result-entry/', views.update_result_entry, name='update_result_entry'),




    # ── Result View URLs ──────────────────────────────────────────────────
    # path('add-result-view/', views.add_result_view, name='add_result_view'),
    # path('load-result-view-exam/', views.load_result_view_exam, name='load_result_view_exam'),
    # path('load-result-view-class/', views.load_result_view_class, name='load_result_view_class'),
    # path('load-result-view-section/', views.load_result_view_section, name='load_result_view_section'),
    # path('search-result-view/', views.search_result_view, name='search_result_view'),
    # path('load-result-details/', views.load_result_details, name='load_result_details'),
    # path('fetch-result-edit/', views.fetch_result_edit, name='fetch_result_edit'),
    # path('update-result-entry/', views.update_result_entry, name='update_result_entry'),
    # path('delete-result-entry/', views.delete_result_entry, name='delete_result_entry'), 




    # ── Result View Render Route ───────────────────────────────────────
    path('add-result-view/', views.add_result_view, name='add_result_view'),

    # ── Dropdowns Routing ──────────────────────────────────────────────
    path('load-result-view-exam/', views.load_result_view_exam, name='load_result_view_exam'),
    path('load-result-view-class/', views.load_result_view_class, name='load_result_view_class'),
    path('load-result-view-section/', views.load_result_view_section, name='load_result_view_section'),
    
    path('load-result-view-students/', views.load_result_view_students, name='load_result_view_students'),

    # ── Search & Actions Routing ───────────────────────────────────────
    path('search-result-view/', views.search_result_view, name='search_result_view'),
    path('load-result-details/', views.load_result_details, name='load_result_details'),
    path('fetch-result-edit/', views.fetch_result_edit, name='fetch_result_edit'),
    path('update-result-entry/', views.update_result_entry, name='update_result_entry'),
    path('delete-result-entry/', views.delete_result_entry, name='delete_result_entry'),
]